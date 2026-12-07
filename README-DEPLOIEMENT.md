# Manuel offensif — installer en app iPhone (PWA)

Ce dossier est **prêt à héberger**. Une fois en ligne, tu « installes » le livre sur ton iPhone :
icône dédiée, plein écran, **hors-ligne**, et **mise à jour automatique** quand je republie.

Contenu du dossier :
- `index.html` — le livre (même contenu que l'artifact claude.ai) + les réglages PWA
- `manifest.webmanifest` — nom, icône, couleurs de l'app
- `sw.js` — le « service worker » : cache hors-ligne + mise à jour (réseau d'abord)
- `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` — les icônes
- `icon.html` — (sert juste à générer les icônes, inutile en ligne mais sans danger)

---

## Étape 1 — Mettre le dossier en ligne (gratuit)

### Option A — Netlify Drop (le plus simple, ~2 min)
1. Va sur **https://app.netlify.com/drop**
2. **Glisse-dépose le dossier `ENCYCLOPEDIE_PWA` entier** dans la zone.
3. Netlify te donne une URL du type `https://nom-aleatoire.netlify.app`. C'est en ligne.
4. (Recommandé) Crée un **compte gratuit** Netlify pour **garder** le site et pouvoir le mettre à jour / le renommer. Sans compte, le site est temporaire.
5. Mise à jour plus tard : re-glisse le dossier (ou connecte-le à un dépôt Git).

### Option B — GitHub Pages (si tu préfères Git)
1. Crée un dépôt GitHub (public) — ex. `manuel-offensif`.
2. Mets **le contenu du dossier à la racine** du dépôt, puis `git push`.
3. Dépôt → **Settings → Pages** → Source : branche `main`, dossier `/root` → Save.
4. Ton URL : `https://TON-PSEUDO.github.io/manuel-offensif/`
5. Mise à jour plus tard : `git push` suffit.

> **Vie privée** : dans les deux cas, l'URL est accessible à **qui a le lien** (non référencé sur Google si tu ne le partages pas, mais pas secret). Le contenu est pédagogique/défensif, sans données perso. Pour un vrai verrou, Cloudflare Pages + Cloudflare Access (gratuit) permet de protéger par e-mail/code — dis-le-moi si tu veux cette variante.

---

## Étape 2 — Installer sur l'iPhone
1. Ouvre l'URL **dans Safari** (important : sur iOS, l'installation PWA passe par Safari, pas Chrome).
2. Bouton **Partager** (le carré avec la flèche) → **« Sur l'écran d'accueil »**.
3. Valide : l'icône **« Offensif »** apparaît sur ton écran d'accueil.
4. Ouvre-la : elle s'affiche en **plein écran**, comme une app.

## Hors-ligne & mise à jour
- **Hors-ligne** : après une première ouverture **avec** réseau, le livre reste consultable sans connexion.
- **Mise à jour** : à chaque ouverture **avec** réseau, l'app charge la dernière version (stratégie « réseau d'abord »). Si jamais elle semble figée sur une vieille version, ferme-la et rouvre-la connecté.

---

## Mettre à jour le contenu (côté Claude)
Quand on ajoute/modifie des chapitres :
1. Je modifie le livre source (`ENCYCLOPEDIE_ATTAQUES/index.html`).
2. Je régénère `ENCYCLOPEDIE_PWA/index.html` et je **monte la version du cache** dans `sw.js`.
3. Tu redéploies (re-glisser sur Netlify, ou `git push`).

> Note : il existe désormais **deux copies** du livre — l'artifact claude.ai (lien iPhone actuel) et cette PWA. Je tiens les deux à jour en parallèle quand on fait évoluer le contenu.
