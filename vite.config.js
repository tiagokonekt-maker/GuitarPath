import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { execFileSync } from 'node:child_process'
import { resolve, join } from 'node:path'
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { Buffer } from 'node:buffer'
import process from 'node:process'

// ── Index du contenu côté app (src/content/index-app.js, corps-lecons.js) ──
// Générés depuis src/content/index.js par scripts/generer-index-app.mjs.
// Régénérés au lancement de Vite (dev et build) puis, en dev, à chaque
// modification d'un fichier de contenu. Le script tourne dans un processus
// à part : Node garde en cache les modules déjà importés, un import dans ce
// processus-ci verrait d'anciennes versions des leçons.
function indexContenuApp() {
  let racine = process.cwd()
  let enBuild = false
  const generer = () => execFileSync(process.execPath, [resolve(racine, 'scripts/generer-index-app.mjs')], { cwd: racine, stdio: 'inherit' })
  return {
    name: 'groply-index-contenu-app',
    configResolved(config) { racine = config.root; enBuild = config.command === 'build' },
    buildStart() {
      try { generer() } catch (e) {
        // Au build, on ne livre jamais un index périmé ; en dev, on continue.
        if (enBuild) throw e
      }
    },
    configureServer(server) {
      let minuteur = null
      const genere = /[\\/]src[\\/]content[\\/](index-app|corps-lecons)\.js$/
      server.watcher.on('all', (_evt, fichier) => {
        if (!/[\\/]src[\\/]content[\\/].*\.js$/.test(fichier) || genere.test(fichier)) return
        clearTimeout(minuteur)
        minuteur = setTimeout(() => { try { generer() } catch { /* erreur déjà affichée */ } }, 150)
      })
    },
  }
}

// ── Stickers (badges, nœuds du parcours) ─────────────────────────────────
// src/design/stickers.js liste les stickers qui ont une image dans
// public/stickers/ (voir scripts/generer-stickers.mjs). Régénéré au lancement et,
// en dev, dès qu'une image y est ajoutée ou retirée. En dev seulement, une
// route reçoit les images préparées par l'atelier local (banc/stickers.html)
// et les écrit dans public/stickers/.
function stickers() {
  let racine = process.cwd()
  let enBuild = false
  const generer = () => execFileSync(process.execPath, [resolve(racine, 'scripts/generer-stickers.mjs')], { cwd: racine, stdio: 'inherit' })
  return {
    name: 'groply-stickers',
    configResolved(config) { racine = config.root; enBuild = config.command === 'build' },
    buildStart() {
      try { generer() } catch (e) { if (enBuild) throw e }
    },
    configureServer(server) {
      const dossier = resolve(racine, 'public/stickers')
      server.watcher.add(dossier)
      let minuteur = null
      server.watcher.on('all', (_evt, fichier) => {
        if (!/[\\/]public[\\/]stickers[\\/][^\\/]+\.webp$/.test(fichier)) return
        clearTimeout(minuteur)
        minuteur = setTimeout(() => { try { generer() } catch { /* erreur déjà affichée */ } }, 150)
      })
      // Liste lue par l'atelier sans importer le manifeste : un import le
      // rechargerait à chaque enregistrement et perdrait les images en cours.
      server.middlewares.use('/__stickers/liste', (_req, res) => {
        const ids = existsSync(dossier) ? readdirSync(dossier).filter(f => f.endsWith('.webp')).map(f => f.slice(0, -5)) : []
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify(ids))
      })
      server.middlewares.use('/__stickers/enregistrer', (req, res) => {
        const refuser = (code, msg) => { res.statusCode = code; res.end(msg) }
        // L'en-tête maison force un pré-vol CORS : une page d'un autre site
        // ne peut pas écrire ici, seul l'atelier servi par ce serveur le peut.
        if (req.method !== 'POST' || req.headers['x-groply-atelier'] !== '1') return refuser(405, 'POST depuis l\'atelier uniquement')
        const id = new URL(req.url, 'http://local').searchParams.get('id') || ''
        if (!/^[a-z0-9_]{1,48}$/.test(id)) return refuser(400, 'id invalide')
        const morceaux = []
        let taille = 0
        req.on('data', (c) => { taille += c.length; if (taille <= 2e6) morceaux.push(c) })
        req.on('end', () => {
          const image = Buffer.concat(morceaux)
          const estWebp = image.length > 12 && image.toString('ascii', 0, 4) === 'RIFF' && image.toString('ascii', 8, 12) === 'WEBP'
          if (taille > 2e6 || !estWebp) return refuser(400, 'WebP de 2 Mo maximum attendu')
          mkdirSync(dossier, { recursive: true })
          writeFileSync(join(dossier, `${id}.webp`), image)
          try { generer() } catch { /* erreur déjà affichée */ }
          res.end('ok')
        })
      })
    },
  }
}

export default defineConfig({
  plugins: [indexContenuApp(), stickers(), react()],
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (/[\\/]node_modules[\\/](react|react-dom)[\\/]/.test(id)) return 'vendor-react'
          // Fichiers de leçons (corps chargés à la demande) : un morceau par
          // leçon, laissé au découpage automatique. corps-lecons.js (la table
          // des chargeurs) suit l'écran qui l'utilise.
          if (/[\\/]src[\\/]content[\\/]cours[\\/]/.test(id)) return
          if (/[\\/]src[\\/]content[\\/]corps-lecons\.js$/.test(id)) return
          if (/[\\/]src[\\/]content[\\/]/.test(id)) return 'content'
          if (/[\\/]src[\\/]supabase[\\/]/.test(id) || /[\\/]src[\\/]supabaseClient\.js$/.test(id)) return 'supabase'
        },
      },
    },
  },
})
