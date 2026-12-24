# Portfolio Terminal

Portfolio de Jules Zhou — une **vue d'ensemble structurée** en monochrome sombre, et un **terminal
interactif** gardé en second mode. **Next.js 16** (App Router, ISR 1 h), **React 19**,
**TypeScript** et **Tailwind CSS 3.4**.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-149eca?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green)

## Démo

[![Portfolio Terminal](public/og.png)](https://portfolio-terminal-lake.vercel.app/)

**En ligne :** [portfolio-terminal-lake.vercel.app](https://portfolio-terminal-lake.vercel.app/)
· **Terminal :** [`/terminal`](https://portfolio-terminal-lake.vercel.app/terminal)
· **Page lisible :** [`/profil`](https://portfolio-terminal-lake.vercel.app/profil)

## Ce qu'il y a dedans

### Vue d'ensemble — `/` (par défaut)

Interface monochrome zinc (`#09090b`, surfaces `#111113`, bordures 1 px, texte `#fafafa` /
`#a1a1aa`) :

- **En-tête compact** : nom, positionnement, statut « disponible pour stage L3 / missions
  freelance », liens GitHub et email.
- **Projets phares** (grille 2 × 2) : Workless, hermes-project-oracle, XEARN, Deckhand — puis une bande
  **Open Source** pleine largeur (chiffres lus dans `assets/stats.json`, datés).
- **Stack & capacités** en lignes fines, puis **parcours**.
- **Topbar 52 px** : sélecteur `Overview | Terminal`, palette `⌘K`, bouton CV (PDF).
- **Palette `⌘K` / `Ctrl+K`** : navigation, ancres projets, GitHub, email, CV.
- La touche `` ` `` (backtick) saute au terminal.

### Terminal — `/terminal`

Le terminal existant, avec la même logique (51 commandes, historique ↑↓, Tab, `Ctrl+L`,
`Ctrl+K`, `Ctrl+±`) sur les mêmes surfaces : en-tête texte compact (pas de bannière ASCII),
prompt `jules@portfolio:~$`, barre de commandes rapides sur mobile.

- **Vitrine** : `about`, `skills`, `projects`, `open <id>`, `experience`, `contact`, `neofetch`, `stats`
- **Fichiers virtuels** : `ls`, `cd`, `cat`, `tree`, `grep`, `pwd`, `man`
- **Jeu** : `calc`, `cowsay`, `fortune`, `banner`, `demo`, `present`, `matrix`, `sl`, `hack`, `sudo hire-me`
- **Système** : `theme`, `lang`, `sound`, `gui` (retour à la vue d'ensemble), `history`, `clear`, `analytics`, `welcome`
- **3 thèmes** (terminal uniquement) : `dark`, `light`, `terminal` (pluie Matrix)

### Bilingue fr / en (terminal)

`lang fr | en` ou `/terminal?lang=en`. L'attribut `lang` du document suit la langue active.

### Page `/profil`

Version documentaire, imprimable A4, pour un lecteur non technique (direction d'école, recruteurs) :
profil, projets, contributions open source, compétences, formation, CV PDF à un clic. Les chiffres
open source sont lus dans **`assets/stats.json`** du dépôt de profil (régénéré chaque jour par GitHub
Actions), avec une valeur de repli si le fichier est indisponible.

### Mobile & accessibilité

- Aucun débordement horizontal à 390 px ; le terminal suit `visualViewport` quand le clavier
  s'ouvre.
- Contraste des textes ≥ 4,5:1 sur la vue d'ensemble (mesuré, min ~7,3:1), outline `:focus-visible`,
  `prefers-reduced-motion` respecté, `role="log"` + `aria-live` sur la sortie du terminal.

### Vie privée

`analytics` compte les commandes dans `localStorage` — aucun service externe, aucune donnée envoyée.

## Démarrage

```bash
git clone https://github.com/iruzen-dono/portfolio-terminal.git
cd portfolio-terminal
npm install
npm run dev        # http://localhost:3000
```

| Script | Effet |
|---|---|
| `npm run dev` | serveur de développement |
| `npm run build` | build de production |
| `npm run start` | sert le build |
| `npm run typecheck` | `tsc --noEmit` |

Paramètres d'URL : `/terminal?cmd=projects`, `/terminal?theme=terminal`, `/terminal?lang=en`.
Les anciens liens `/?cmd=projects` redirigent vers `/terminal?cmd=projects`.

## Structure

```
src/
├── app/
│   ├── layout.tsx          # métadonnées, Inter + JetBrains Mono, lang
│   ├── page.tsx            # vue d'ensemble : GitHub (ISR) + stats OSS
│   ├── globals.css         # tokens zinc, thèmes terminal, animations
│   ├── not-found.tsx       # 404
│   ├── terminal/page.tsx   # /terminal : fetch GitHub + params d'URL
│   └── profil/             # page documentaire + CSS impression
├── components/
│   ├── Overview.tsx        # en-tête, projets phares, stack, parcours
│   ├── Topbar.tsx          # 52 px sticky : Overview | Terminal, ⌘K, CV
│   ├── SitePalette.tsx     # palette ⌘K (navigation, projets, liens)
│   ├── TerminalView.tsx    # enveloppe client du terminal (thème, langue, viewport)
│   ├── Terminal.tsx        # terminal interactif (historique, Tab, palette)
│   ├── CommandPalette.tsx  # Ctrl+K du terminal
│   └── icons.tsx           # marque GitHub (lucide v1 n'a plus les logos)
└── lib/
    ├── commands.tsx        # moteur des 51 commandes
    ├── data.ts             # contenu du portfolio
    ├── fileSystem.ts       # arborescence virtuelle
    ├── i18n.ts             # fr / en
    ├── ossStats.ts         # chiffres OSS lus depuis stats.json
    ├── github.ts, mergeGitHubData.ts
    ├── analytics.ts        # compteur local
    └── useSound.ts, confetti.ts, PortfolioContext.tsx
```

## Technologies

- **Framework** : Next.js 16 (App Router, ISR)
- **Langage** : TypeScript 5
- **Style** : Tailwind CSS 3.4
- **Icônes** : lucide-react
- **Polices** : Inter (UI), JetBrains Mono (tags, méta, terminal)
- **Déploiement** : Vercel

## License

MIT — voir [LICENSE](./LICENSE).
