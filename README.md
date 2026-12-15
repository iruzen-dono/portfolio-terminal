# Portfolio Terminal

Portfolio interactif sous forme de terminal — **Next.js 16** (App Router, ISR 1 h), **React 19**,
**TypeScript** et **Tailwind CSS 3.4**.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-149eca?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green)

## Démo

[![Portfolio Terminal](public/og.png)](https://portfolio-terminal-lake.vercel.app/)

**En ligne :** [portfolio-terminal-lake.vercel.app](https://portfolio-terminal-lake.vercel.app/) ·
**Page lisible :** [`/profil`](https://portfolio-terminal-lake.vercel.app/profil)

Tape `help` pour la liste des commandes, `theme <dark|light|terminal>` pour changer d'ambiance,
`lang en` pour passer en anglais, `gui` pour quitter le terminal. Les easter eggs sont dans `sudo hire-me` 😉

## Ce qu'il y a dedans

### Terminal — 51 commandes

- **Vitrine** : `about`, `skills`, `projects`, `open <id>`, `experience`, `contact`, `neofetch`, `stats`
- **Fichiers virtuels** : `ls`, `cd`, `cat`, `tree`, `grep`, `pwd`, `man`
- **Jeu** : `calc`, `cowsay`, `fortune`, `banner`, `demo`, `present`, `matrix`, `sl`, `hack`, `sudo hire-me`
- **Système** : `theme`, `lang`, `sound`, `gui`, `history`, `clear`, `analytics`, `welcome`
- **Autocomplétion** : Tab complète au meilleur préfixe (`proj` → `/projects`), liste les suggestions sinon
- **Historique** (↑↓), `Ctrl+L` pour effacer, `Ctrl+K` pour la palette, `Ctrl+±` pour la taille du texte
- **3 thèmes** : `dark`, `light`, `terminal` (pluie Matrix)

### Mode GUI — `?mode=gui`

Même contenu, présentation classique : hero avec effet machine à écrire, sections révélées au scroll,
compétences par paliers d'usage, timeline d'expérience, contact.

### Bilingue fr / en

`lang fr | en` ou `?lang=en` à l'URL. L'attribut `lang` du document suit la langue active.

### Page `/profil`

Version documentaire, imprimable A4, pour un lecteur non technique (direction d'école, recruteurs) :
profil, projets, contributions open source, compétences, formation, CV PDF à un clic. Les chiffres
open source sont lus dans **`assets/stats.json`** du dépôt de profil (régénéré chaque jour par GitHub
Actions), avec une valeur de repli si le fichier est indisponible.

### Mobile

Barre de commandes rapides, boutons historique ▲▼ et envoi ⏎, viewport suivi par `visualViewport`.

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

Paramètres d'URL : `?cmd=projects`, `?mode=gui`, `?theme=terminal`, `?lang=en`.

## Structure

```
src/
├── app/
│   ├── layout.tsx          # métadonnées, police, lang
│   ├── page.tsx            # fetch GitHub (ISR) + paramètres d'URL
│   ├── globals.css         # thèmes, animations
│   ├── not-found.tsx       # 404 façon terminal
│   └── profil/             # page documentaire + CSS impression
├── components/
│   ├── ClientApp.tsx       # thème, langue, mode, intro, transitions
│   ├── Terminal.tsx        # terminal interactif (historique, Tab, palette)
│   ├── GUIMode.tsx         # interface classique
│   ├── CommandPalette.tsx  # Ctrl+K
│   ├── Intro.tsx           # 600 ms, jamais devant le contenu
│   ├── MatrixRain.tsx      # thème terminal
│   └── GlitchTakeover.tsx  # easter egg Konami
└── lib/
    ├── commands.tsx        # moteur des 51 commandes
    ├── data.ts             # contenu du portfolio
    ├── fileSystem.ts       # arborescence virtuelle
    ├── i18n.ts             # fr / en
    ├── ossStats.ts         # chiffres OSS lus depuis stats.json
    ├── github.ts, mergeGitHubData.ts
    ├── analytics.ts        # compteur local
    └── useSound.ts, useKonami.ts, confetti.ts, PortfolioContext.tsx
```

## Technologies

- **Framework** : Next.js 16 (App Router, ISR)
- **Langage** : TypeScript 5
- **Style** : Tailwind CSS 3.4
- **Déploiement** : Vercel

## License

MIT — voir [LICENSE](./LICENSE).
