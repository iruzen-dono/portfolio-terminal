/* ─────────────────────────────────────────────────────
   homePage — the new portfolio's home page, rendered as
   one HTML string from live stats. Server side only.

   Design system: design-taste-frontend kit (stone-blueprint
   palette, Familjen Grotesk + IBM Plex Mono, hero collage,
   tabs-tour workbench, counter-rolls statement, split with
   diff-review, iris-opens contributions band, FAQ, dark
   closing footer).
   ───────────────────────────────────────────────────── */

import { measuredOn, repoName, type OssStats } from "./ossStats";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const GITHUB = "https://github.com/iruzen-dono";
const EMAIL = "juleszhou01@gmail.com";
const PHONE = "+228 70 41 88 80";

const MARK = `<span class="mark mark--initial" aria-hidden="true">J</span>`;

/* ── header ───────────────────────────────────────────── */
function renderNav(): string {
  return `
<header class="nav nav--centre">
  <div class="wrap nav__bar">
    <a class="nav__logo" href="#top">${MARK}Jules Zhou</a>
    <nav class="nav__links" aria-label="Principal">
      <div class="nav__item"><a class="nav__link" href="#travaux">Travaux</a></div>
      <div class="nav__item"><a class="nav__link" href="#bilan">Open source</a></div>
      <div class="nav__item"><a class="nav__link" href="#parcours">Parcours</a></div>
      <div class="nav__item"><a class="nav__link" href="#methode">Méthode</a></div>
      <div class="nav__item"><a class="nav__link" href="/profil">Profil</a></div>
    </nav>
    <div class="nav__actions">
      <a class="btn btn--primary" href="/resume.pdf" download>Télécharger le CV</a>
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-label="Menu"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
  </div>
</header>`;
}

/* ── hero (collage) ───────────────────────────────────── */
function renderHero(stats: OssStats): string {
  const merged = stats.prs.external_merged;
  const repos = stats.prs.merged_external_repos;

  return `
<section class="hero hero--collage" data-enter aria-labelledby="hero-h">
  <div class="wrap"><div class="hero-text grid hero__grid">
    <div class="hero__text span-5">
      <h1 id="hero-h">Jules Zhou, développeur d'outils pour agents IA</h1>
      <p class="hero__lead">À Lomé, je construis en Python et TypeScript des outils pour agents de code : audit de contexte, mémoire portable, moteur de workflow. ${merged} correctifs mergés dans ${repos} dépôts open source.</p>
      <div class="btn-row"><a class="btn btn--primary" href="/resume.pdf" download>Télécharger le CV</a><a class="btn btn--secondary" href="#travaux">Voir les travaux</a></div>
      <p class="hero__proof">Stage recherché, à Lomé ou à distance.</p>
    </div>
    <div class="hero__art span-6 start-7" role="img" aria-label="Le rapport d'audit de Project Oracle : des règles de contexte confirmées, d'autres contredites par le code">
      <div class="ly-piece ly-piece--main d-win" aria-hidden="true">
        <div class="d-win__bar"><span class="d-win__dots"><i></i><i></i><i></i></span><span>project-oracle · audit</span></div>
        <div class="d-win__body">
          <div class="d-side">
            <span><i></i>Règles</span><span class="is-on"><i></i>Audit</span><span><i></i>Contexte</span><span><i></i>Langages</span><span><i></i>Rapports</span>
            <span class="d-side__label">Cibles</span><span><i></i>AGENTS.md</span><span><i></i>CLAUDE.md</span>
          </div>
          <div class="d-main">
            <div class="d-main__head"><h3>Audit</h3><span class="d-btn">Régénérer</span></div>
            <div class="d-tabs"><span class="is-on">Toutes 21</span><span>Confirmées 12</span><span>Contredites 3</span></div>
            <div class="d-rows">
              <div class="d-row"><span class="d-thumb" style="background:#e4e7ef"></span><div><b>npm run test</b><small>AGENTS.md · ligne 14</small></div><span class="num">12/12</span><span class="d-chip">Confirmée</span></div>
              <div class="d-row"><span class="d-thumb" style="background:#dfe5f2"></span><div><b>next lint</b><small>AGENTS.md · script absent</small></div><span class="num">0/1</span><span class="d-chip d-chip--out">Contredite</span></div>
              <div class="d-row"><span class="d-thumb" style="background:#e9e7df"></span><div><b>pnpm build</b><small>README.md · CI verte</small></div><span class="num">4/4</span><span class="d-chip">Confirmée</span></div>
              <div class="d-row"><span class="d-thumb" style="background:#e0e7e3"></span><div><b>tests dans tests/</b><small>AGENTS.md · dossier vide</small></div><span class="num">0</span><span class="d-chip d-chip--out">Contredite</span></div>
              <div class="d-row"><span class="d-thumb" style="background:#e8e3e0"></span><div><b>docs/ existe</b><small>AGENTS.md · dossier absent</small></div><span class="num">0/1</span><span class="d-chip d-chip--low">Non vérifiable</span></div>
              <div class="d-row"><span class="d-thumb" style="background:#e4e7ef"></span><div><b>python -m pytest</b><small>Makefile · cible trouvée</small></div><span class="num">3/3</span><span class="d-chip">Confirmée</span></div>
            </div>
          </div>
        </div>
      </div>
      <div class="ly-piece ly-piece--note d-card" aria-hidden="true" data-ly-steps="700">
        <div class="d-card__row"><h5>Audit terminé</h5><span class="d-chip" data-step data-step-at="4">Écrit</span></div>
        <div class="d-note__line" data-step><i class="warn">!</i><span><b>next lint</b> n'existe plus dans package.json</span></div>
        <div class="d-note__line" data-step><i>✓</i><span><b>AGENTS.md</b> réécrit, 18 règles conservées</span></div>
        <div class="d-note__line" data-step><i>✓</i><span>CI bloquée avant le merge</span></div>
      </div>
    </div>
  </div></div>
</section>`;
}

/* ── #travaux: tabs-tour ──────────────────────────────── */
function renderTravaux(): string {
  const projects = [
    {
      id: "workless",
      tab: "Workless",
      label: "2026 · Moteur de workflow",
      text: `Moteur d'automatisation auto-hébergé : éditeur visuel, exécution de graphes de tâches, webhooks et ordonnancement. Installable sur une machine à soi, comme alternative à Zapier ou Make.`,
      link: `${GITHUB}/workless`,
      linkText: "Ouvrir le dépôt Workless",
      screen: "pipeline-board",
      slot: "at-rise fit",
      style: "--fit-max: 480px; --w: 480px",
    },
    {
      id: "oracle",
      tab: "Project Oracle",
      label: "2026 · CLI Python",
      text: `Outil en ligne de commande qui audite la documentation de contexte destinée aux agents IA. Il relève les règles que le code contredit, régénère AGENTS.md et fait échouer l'intégration continue en cas de dérive.`,
      link: `${GITHUB}/project-oracle`,
      linkText: "Ouvrir le dépôt Project Oracle",
      screen: "terminal-run",
      slot: "at-rise fit",
      style: "--fit-max: 460px; --w: 460px",
    },
    {
      id: "memory-vault",
      tab: "memory-vault",
      label: "2026 · Outil Python",
      text: `Format et outil qui empaquettent une session d'agent IA en un fichier de contexte portable. Le pack se relit d'un modèle et d'une machine à l'autre, sans le serveur d'origine.`,
      link: `${GITHUB}/memory-vault`,
      linkText: "Ouvrir le dépôt memory-vault",
      screen: "code",
      slot: "at-rise to-edge",
      style: "--w: 400px",
    },
    {
      id: "deckhand",
      tab: "Deckhand",
      label: "2026 · Générateur de slides",
      text: `Générateur de slides pour agents de code : huit mises en page éditoriales, une feuille CSS, zéro dépendance. HTML en entrée, PDF et PNG en sortie.`,
      link: `${GITHUB}/deckhand`,
      linkText: "Ouvrir le dépôt Deckhand",
      screen: "window",
      slot: "at-corner to-edge",
      style: "--ax: 56px; --ay: 56px",
    },
    {
      id: "xearn",
      tab: "XEARN",
      label: "2025 — en cours · Plateforme",
      text: `Plateforme panafricaine de micro-revenus numériques, en monorepo : plus de 40 endpoints API, suite de tests automatisés, gamification et panneau d'administration.`,
      link: `${GITHUB}/XEARN`,
      linkText: "Ouvrir le dépôt XEARN",
      screen: "stat",
      slot: "at-rise to-edge",
      style: "--w: 420px",
    },
    {
      id: "hermes",
      tab: "Hermes",
      label: "2025 — aujourd'hui · Agent IA",
      text: `Agent autonome en continu sur Telegram, Discord, CLI et bureau : outils, skills, tâches planifiées, mémoire persistante et serveurs MCP. Le cœur open source vient d'un projet externe ; je l'exploite et j'écris les outils autour.`,
      link: `${GITHUB}/hermes-plugin-gen`,
      linkText: "Ouvrir le dépôt hermes-plugin-gen",
      screen: "chat",
      slot: "at-rise to-edge",
      style: "--w: 400px",
    },
  ];

  const screens: Record<string, string> = {
    "pipeline-board": fragmentPipelineBoard(),
    "terminal-run": fragmentTerminalRun(),
    code: fragmentCode(),
    window: fragmentDeckhandWindow(),
    stat: fragmentXearnStat(),
    chat: fragmentHermesChat(),
  };

  const tabs = projects
    .map(
      (p, i) =>
        `<button class="tab" id="pjtab-${i + 1}" role="tab" type="button" aria-controls="pj-pane-${i + 1} pj-screen-${i + 1}" aria-selected="${i === 0 ? "true" : "false"}"${i === 0 ? "" : ' tabindex="-1"'}>${esc(p.tab)}</button>`
    )
    .join("\n          ");

  const panels = projects
    .map(
      (p, i) => `
        <div class="tabpanel" id="pj-pane-${i + 1}" role="tabpanel" aria-labelledby="pjtab-${i + 1}"${i === 0 ? "" : " hidden"}>
          <p class="t-label">${esc(p.label)}</p>
          <p class="tabpanel__text">${esc(p.text)}</p>
          <a class="link" href="${p.link}" target="_blank" rel="noopener noreferrer">${esc(p.linkText)}</a>
        </div>`
    )
    .join("");

  const slots = projects
    .map(
      (p, i) => `
          <div class="${p.slot}" id="pj-screen-${i + 1}" role="tabpanel" aria-labelledby="pjtab-${i + 1}"${i === 0 ? "" : " hidden"}${p.style ? ` style="${p.style}"` : ""}>
            ${screens[p.screen]}
          </div>`
    )
    .join("");

  return `
<section class="section" id="travaux" aria-labelledby="travaux-h">
  <div class="wrap">
    <div class="grid tour">
      <div class="span-5">
        <div class="section-head">
          <h2 id="travaux-h">Six projets d'outils pour agents de code</h2>
          <p>Chaque onglet ouvre un dépôt réel. Le code est public, sauf le cœur de Hermes qui vient d'un projet externe.</p>
        </div>
        <div class="tabs" role="tablist" aria-label="Projets">
          ${tabs}
        </div>
        ${panels}
      </div>
      <div class="frame frame--split span-6 start-7">
        <div class="stage stage--fade-br">
          <span class="sr-only">Aperçu en direct du projet sélectionné</span>${slots}
        </div>
      </div>
    </div>
  </div>
</section>`;
}

/* ── #bilan: statement + counter-rolls ────────────────── */
function renderBilan(stats: OssStats): string {
  const f = [
    { n: stats.prs.external, l: "pull requests externes envoyées" },
    { n: stats.prs.external_merged, l: `mergées, dans ${stats.prs.merged_external_repos} dépôts` },
    { n: stats.prs.external_repos, l: "dépôts externes contribués" },
    { n: 2, l: "paquets publiés sur PyPI" },
  ];
  const cells = f
    .map(
      (x) =>
        `<div class="span-3"><p class="t-stat">${x.n}</p><p class="t-small muted">${esc(x.l)}</p></div>`
    )
    .join("\n      ");

  return `
<section class="section" id="bilan" aria-labelledby="bilan-h">
  <div class="wrap">
    <div class="section-head">
      <h2 id="bilan-h">Des outils ouverts, mesurés chaque jour</h2>
      <p>Les chiffres viennent du fichier stats.json de mon dépôt de profil, réécrit chaque matin par GitHub Actions. Mesuré le ${esc(measuredOn(stats.generated_at))}.</p>
    </div>
    <div class="grid bilan" data-moment="counter-rolls">
      ${cells}
    </div>
    <p class="bilan__more"><a class="link" href="#contributions">Voir les correctifs</a></p>
  </div>
</section>`;
}

/* ── #parcours: split + the CV document preview ──────── */
function renderParcours(): string {
  return `
<section class="section" id="parcours" aria-labelledby="parcours-h">
  <div class="wrap">
    <div class="grid">
      <div class="span-5">
        <div class="section-head">
          <h2 id="parcours-h">Parcours du développeur</h2>
        </div>
        <p class="lead">Deux ans d'informatique et de génie logiciel, puis une licence en intelligence artificielle et big data.</p>
        <ul class="rows">
          <li>
            <span class="rows__name">Licence IA &amp; Big Data</span>
            <span class="rows__value">2026 — en cours</span>
            <p>Ascencia Keyce Togo, Lomé · 3e année, machine learning.</p>
          </li>
          <li>
            <span class="rows__name">Informatique &amp; Génie Logiciel</span>
            <span class="rows__value">2023 — 2025</span>
            <p>Collège de Paris Supérieur, Lomé.</p>
          </li>
          <li>
            <span class="rows__name">Baccalauréat série C</span>
            <span class="rows__value">2023</span>
            <p>Maths et sciences physiques.</p>
          </li>
        </ul>
        <p class="parcours__more"><a class="link" href="/profil">Ouvrir le profil complet et le CV</a></p>
      </div>
      <div class="frame span-6 start-7" style="--ratio: 80%">
        <div class="stage stage--fade-b">
          <div class="at-rise to-edge" style="--w: 440px">
            ${fragmentCvDoc()}
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`;
}

/* ── #methode: split-text-left + diff-review ──────────── */
function renderMethode(): string {
  return `
<section class="section" id="methode" aria-labelledby="methode-h">
  <div class="wrap">
    <div class="grid">
      <div class="span-5">
        <div class="section-head">
          <h2 id="methode-h">Des correctifs d'outils, chacun avec son test</h2>
        </div>
        <p class="lead">Un bug relevé dans un dépôt open source est reproduit, corrigé, puis couvert par un test de non-régression. La justification du changement tient dans le fil de revue, avant de demander une relecture.</p>
        <ul class="facts">
          <li><span>28</span> langages lus par Project Oracle</li>
          <li><span>0</span> dépendance : bibliothèque standard Python</li>
          <li><span>8</span> mises en page dans une seule feuille CSS</li>
        </ul>
        <p><a class="link" href="${GITHUB}/project-oracle" target="_blank" rel="noopener noreferrer">Lire le code de Project Oracle</a></p>
      </div>
      <div class="frame frame--split span-6 start-7">
        <div class="stage stage--fade-br">
          <div class="at-rise fit to-edge" style="--fit-max: 480px">
            ${fragmentDiffReview()}
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`;
}

/* ── #contributions: ground-inverse + iris-opens ──────── */
function renderContributions(stats: OssStats): string {
  const merged = Object.entries(stats.merged_by_repo).sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0])
  );
  const max = merged[0]?.[1] ?? 1;
  const top = merged.filter(([, n]) => n > 1);
  const rest = merged.filter(([, n]) => n === 1).map(([full]) => repoName(full));

  const bars = top
    .map(
      ([full, n]) => `
          <li class="bar">
            <span class="bar__name">${esc(repoName(full))}</span>
            <span class="bar__track" aria-hidden="true"><i style="--v: ${Math.round((n / max) * 100)}%"></i></span>
            <span class="bar__n">${n}</span>
          </li>`
    )
    .join("");

  const restLine =
    rest.length > 0
      ? `<p class="contrib__rest t-small">${rest.length} autres dépôts à 1 correctif : ${esc(rest.join(", "))}.</p>`
      : "";

  const queue = Object.entries(stats.queue_by_repo).sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0])
  );
  const queueLine = queue.map(([full, n]) => `${esc(repoName(full))} ${n}`).join(" · ");

  const topLine = merged.slice(0, 3).map(([f]) => repoName(f)).join(", ");

  return `
<section class="section ground-inverse" id="contributions" data-moment="iris-opens" data-moment-opts='{"from": "base"}' aria-labelledby="contrib-h">
  <div class="wrap">
    <div class="section-head">
      <h2 id="contrib-h">Où les correctifs d'outils ont atterri</h2>
      <p>Les dépôts externes où au moins un correctif a été mergé, et ceux dont la revue est encore ouverte. Top : ${esc(topLine)}.</p>
    </div>
    <div class="grid contrib">
      <div class="span-5">
        <p class="t-label">Correctifs mergés par dépôt</p>
        <ul class="bars">
          ${bars}
        </ul>
        ${restLine}
      </div>
      <div class="span-6 start-7 contrib__queue">
        <p class="t-label">En revue · ${stats.prs.external_open}</p>
        <p class="contrib__queue-line">${queueLine}</p>
        <p class="t-small muted">Mesuré le ${esc(measuredOn(stats.generated_at))} depuis l'API GitHub.</p>
      </div>
    </div>
    <p class="contrib__more"><a class="link" href="${GITHUB}" target="_blank" rel="noopener noreferrer">Ouvrir le profil GitHub</a></p>
  </div>
</section>`;
}

/* ── #questions: FAQ ──────────────────────────────────── */
function renderQuestions(): string {
  const items: [string, string][] = [
    [
      "Tu cherches quoi ?",
      "Un stage en développement logiciel ou IA. La période et la durée se conviennent avec l'école ; sur place à Lomé ou à distance.",
    ],
    [
      "Tu utilises l'IA pour écrire ton code ?",
      "Oui. J'écris avec des assistants, puis je relis, teste et corrige jusqu'à ce que ça tourne. Chaque correctif open source est vérifié avant d'être proposé.",
    ],
    [
      "Quels langages maîtrises-tu ?",
      "TypeScript, Python et SQL au quotidien sur mes projets ; Node, Drizzle, Docker et Cloudflare ponctuellement ; Java, PHP, Laravel et NestJS en cours et projets académiques.",
    ],
    [
      "Pourquoi trois SaaS n'apparaissent pas ici ?",
      "Ils n'ont pas de démonstration publique. Je les mentionne en une ligne sur le CV ; cette page ne montre que ce qui se clique ou s'installe.",
    ],
    [
      "Que contient le CV ?",
      "Une page : formation, projets publics, contributions open source mesurées et coordonnées. Même contenu que la page Profil, en PDF.",
    ],
  ];
  const list = items
    .map(
      ([q, a]) => `
          <div class="faq__item">
            <p class="faq__q">${esc(q)}</p>
            <p>${esc(a)}</p>
          </div>`
    )
    .join("");

  return `
<section class="section" id="questions" aria-labelledby="faq-h">
  <div class="wrap">
    <div class="grid">
      <div class="span-5">
        <div class="section-head">
          <h2 id="faq-h">Questions</h2>
          <p>Ce qu'on me demande avant un entretien.</p>
        </div>
        <p><a class="link" href="mailto:${EMAIL}">Écrire à ${EMAIL}</a></p>
      </div>
      <div class="span-6 start-7">
        <div class="faq">${list}
        </div>
      </div>
    </div>
  </div>
</section>`;
}

/* ── footer.closing (close-type + footer-dark) ────────── */
function renderFooter(): string {
  return `
<footer class="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
  <div class="wrap">
    <div class="closing__cta close--type">
      <div class="section-head"><h2 id="close-h">Emportez le CV en une page</h2></div>
      <p class="t-small muted">PDF d'une page, en français ou en anglais. Stage recherché, à Lomé ou à distance.</p>
      <a class="btn btn--primary btn--xl btn--wide" href="/resume.pdf" download>Télécharger le CV<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg></a>
    </div>
    <div class="closing__links">
      <div class="grid">
        <div class="span-4 stack-5">
          <a class="nav__logo" href="#top">${MARK}Jules Zhou</a>
          <p class="footer__lede">Outils pour agents de code, à Lomé.</p>
        </div>
        <div class="span-2 footer__col">
          <h3>Explorer</h3>
          <ul>
            <li><a href="#travaux">Travaux</a></li>
            <li><a href="#bilan">Open source</a></li>
            <li><a href="#parcours">Parcours</a></li>
            <li><a href="#methode">Méthode</a></li>
          </ul>
        </div>
        <div class="span-2 footer__col">
          <h3>Projets</h3>
          <ul>
            <li><a href="${GITHUB}/workless" target="_blank" rel="noopener noreferrer">Workless</a></li>
            <li><a href="${GITHUB}/project-oracle" target="_blank" rel="noopener noreferrer">Project Oracle</a></li>
            <li><a href="${GITHUB}/memory-vault" target="_blank" rel="noopener noreferrer">memory-vault</a></li>
            <li><a href="${GITHUB}/deckhand" target="_blank" rel="noopener noreferrer">Deckhand</a></li>
          </ul>
        </div>
        <div class="span-2 footer__col">
          <h3>CV</h3>
          <ul>
            <li><a href="/resume.pdf" download>CV français</a></li>
            <li><a href="/resume-en.pdf" download>CV anglais</a></li>
            <li><a href="/profil">Profil complet</a></li>
            <li><a href="/terminal">Ancien terminal</a></li>
          </ul>
        </div>
        <div class="span-2 footer__col">
          <h3>Contact</h3>
          <ul>
            <li><a href="mailto:${EMAIL}">${EMAIL}</a></li>
            <li><a href="tel:${PHONE.replace(/\s/g, "")}">${PHONE}</a></li>
            <li><a href="${GITHUB}" target="_blank" rel="noopener noreferrer">github.com/iruzen-dono</a></li>
          </ul>
        </div>
      </div>
      <div class="footer__legal">
        <span>© 2026 Jules Zhou</span>
        <span>Lomé, Togo</span>
        <div class="socials"></div>
      </div>
    </div>
  </div>
</footer>`;
}

/* ── fragments (kit markup, rewritten) ────────────────── */

function fragmentPipelineBoard(): string {
  const step = (name: string, icon: string, cmd: string, time: string, state: string, k?: string) => {
    const cls = state === "done" ? "ui-pipe__step is-done" : state === "run" ? "ui-pipe__step is-run" : "ui-pipe__step";
    const kAttr = k ? ` style="--k:${k}"` : "";
    const tAttr = state === "run" ? ` data-time="${time}"` : "";
    const tShow = state === "run" ? time.split(" ")[0] : time;
    return `<li class="${cls}" data-step="${name.toLowerCase()}"${kAttr}><span class="ui-pipe__ico"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-pipe__name"><span class="ui-pipe__tool" aria-hidden="true"><img src="/assets/ui/icons/${icon}.svg" alt=""></span><span class="ui-pipe__nm">${name}</span></span><code class="ui-pipe__cmd">${cmd}</code><span class="ui-pipe__time" data-time${tAttr}>${tShow}</span><span class="ui-pipe__bar"><i></i></span></li>`;
  };
  const line = (stepName: string, html: string, on = false) =>
    `<span class="ui-pipe__line${on ? " is-on" : ""}" data-step="${stepName}">${html}</span>`;

  return `<div class="ui ui-panel ui-pipe" data-ui="pipeline-board">
  <div class="ui-pipe__head">
    <svg class="ui-icon ui-pipe__branch" viewBox="0 0 16 16" aria-hidden="true"><circle cx="4.5" cy="3.5" r="1.5"/><circle cx="4.5" cy="12.5" r="1.5"/><circle cx="11.5" cy="5" r="1.5"/><path d="M4.5 5v6M11.5 6.5c0 2.6-2.2 3.6-5.6 4.6"/></svg>
    <span class="ui-pipe__repo">workless/engine</span><i class="ui-pipe__slash">/</i><code class="ui-pipe__ref">main</code>
    <span class="ui-pipe__run">#72</span>
    <span class="ui-spacer"></span>
    <span class="ui-pipe__total"><svg class="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8.5" r="5.5"/><path d="M8 5.5v3l2 1.25M6.5 1.75h3"/></svg><span data-pipe-total>38s</span></span>
    <span class="ui-chip ui-chip--ink ui-chip--live ui-pipe__chip" data-pipe-chip data-done="Terminé">En cours</span>
  </div>
  <div class="ui-pipe__commit">
    <span class="ui-avatar" data-tone="4">WL</span>
    <span class="ui-pipe__msg">Sync factures → Notion</span>
    <code class="ui-pipe__sha">4c1a9d2</code>
    <button class="ui-btn ui-btn--ghost ui-btn--sm ui-pipe__btn" type="button" tabindex="-1" data-pipe-btn data-done="Relancer">Annuler</button>
  </div>
  <ol class="ui-pipe__steps">
    ${step("Déclencheur", "git", "hooks/sync", "4s", "done")}
    ${step("Contexte", "nodejs", "4 variables", "6s", "done")}
    ${step("Requête", "docker", "GET pages", "1m 02s", "run", "0.6")}
    ${step("Transforme", "nodejs", "18 champs", "Queued", "queued")}
    ${step("Notifie", "docker", "1 message", "Queued", "queued")}
  </ol>
  <div class="ui-pipe__log" aria-hidden="true">
    ${line("déclencheur", "<b>$</b>workless trigger sync-factures")}
    ${line("déclencheur", "webhook reçu · 200")}
    ${line("déclencheur", "exécution #72 démarrée")}
    ${line("contexte", "<b>$</b>load variables")}
    ${line("contexte", "trimestre = 2026-T4")}
    ${line("contexte", "devise = FCFA")}
    ${line("requête", "<b>$</b>GET /v1/databases/factures/query", true)}
    ${line("requête", "18 pages reçues", true)}
    ${line("transforme", "<b>$</b>map fields")}
    ${line("transforme", "18 champs mappés · 0 erreur")}
    ${line("notifie", "<b>$</b>POST slack/notify")}
    ${line("notifie", "message posté dans #factures")}
  </div>
</div>`;
}

function fragmentTerminalRun(): string {
  const logRow = (path: string, n: string, t: string, tick = true) =>
    `<div class="ui-term__ln ui-term__log" data-term-out data-term-step>${tick ? '<svg class="ui-term__tick" viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg>' : ""}<span class="ui-term__path">${path}</span><span class="ui-term__n">${n}</span><span class="ui-term__t">${t}</span></div>`;

  return `<div class="ui ui-panel ui-term" data-ui="terminal-run">
  <div class="ui-term__head">
    <span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="ui-term__title">project-oracle</span>
    <span class="ui-meta">zsh</span>
    <span class="ui-spacer"></span>
    <span class="ui-chip ui-chip--plain ui-term__branch"><svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="3.5" r="1.5"/><circle cx="5" cy="12.5" r="1.5"/><circle cx="11" cy="5.5" r="1.5"/><path d="M5 5v6M11 7c0 2.6-6 1.8-6 4"/></svg>main</span>
  </div>
  <div class="ui-term__screen" data-term-screen>
    <div class="ui-term__track" data-term-track>
      <div class="ui-term__ln ui-term__cmd"><span class="ui-term__cwd">~/<span class="ui-term__up">projets/</span>oracle</span><span class="ui-term__sig">$</span><span class="ui-term__typed" data-term-cmd>oracle audit .</span></div>
      <div class="ui-term__ln ui-term__meter" data-term-out data-term-meter><span class="ui-term__bar" style="--p:1"><i></i></span><span class="ui-term__count" data-term-count>4 règles sur 4</span></div>
      ${logRow("AGENTS.md", "12 règles", "9 justes")}
      ${logRow("CLAUDE.md", "5 règles", "4 justes")}
      ${logRow("README.md", "4 règles", "1 contredite")}
      ${logRow("docs/setup.md", "0 règle", "ignoré")}
      <div class="ui-term__ln ui-term__gap" data-term-out aria-hidden="true"></div>
      <div class="ui-term__ln ui-term__sum" data-term-out><span class="ui-term__key">Règles</span><span class="ui-term__val">21 vérifiées</span><span class="ui-term__dim">(21)</span></div>
      <div class="ui-term__ln ui-term__sum" data-term-out><span class="ui-term__key">Contredites</span><span class="ui-term__val">3</span><span class="ui-term__dim">(2)</span></div>
      <div class="ui-term__ln ui-term__done" data-term-out data-term-done><span class="ui-term__ok"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.3 2.4 2.4 4.6-5"/></svg></span><b>Terminé</b><span class="ui-term__dim">en 0,4 s</span></div>
      <div class="ui-term__ln ui-term__cmd" data-term-next><span class="ui-term__cwd">~/<span class="ui-term__up">projets/</span>oracle</span><span class="ui-term__sig">$</span><span class="ui-term__typed"></span><i class="ui-term__caret" aria-hidden="true"></i></div>
    </div>
  </div>
</div>`;
}

function fragmentCode(): string {
  const ln = (n: number, html: string, cls = "", note = "") =>
    `<span class="ui-code__ln${cls ? " " + cls : ""}" data-n="${n}"${note ? ` data-note="${esc(note)}"` : ""}>${html}</span>`;

  return `<div class="ui ui-panel ui-code" data-ui="code">
  <div class="ui-code__tabs">
    <span class="ui-code__tab is-on"><i class="ui-code__lang">PY</i>pack.py</span>
    <span class="ui-code__tab"><i class="ui-code__lang">JSON</i>manifest.json</span>
    <span class="ui-spacer"></span>
    <span class="ui-chip ui-chip--plain ui-code__chip" data-code-chip>v2</span>
  </div>
  <pre class="ui-code__pre"><code><span class="ui-code__ln" data-n="12"><span class="k">def</span> <span class="f">pack</span>(session, title):</span>
${ln(13, '    entries = <span class="f">read_turns</span>(session)')}
${ln(14, '    summary = <span class="f">compress</span>(entries)', "", "Résume les tours avant de compresser.")}
${ln(15, '    manifest = <span class="f">Manifest</span>(title, model=session.model)', "is-mark")}
${ln(16, '    <span class="c"># le pack se relit sans le serveur</span>')}
${ln(17, '    <span class="k">return</span> <span class="f">archive</span>(manifest, entries)', "", "Écrit le fichier .hermes-memory.")}
${ln(18, '')}
${ln(19, '<span class="f">pack</span>(<span class="s">"2026-12-16"</span>, <span class="s">"Audit Oracle"</span>)')}
</code></pre>
  <div class="ui-code__hint" data-code-hint><span class="ui-dot"></span><span data-code-text>Un pack = un manifeste + les tours, relisible partout.</span></div>
</div>`;
}

function fragmentDeckhandWindow(): string {
  const row = (initials: string, tone: number, name: string, sub: string, st: string, stCls: string, age: string) =>
    `<li class="ui-win__row" data-row><span class="ui-avatar" data-tone="${tone}">${initials}</span><span class="ui-win__who">${name}</span><span class="ui-win__sub">${sub}</span><span class="ui-win__st${stCls ? " " + stCls : ""}" data-st>${st}</span><span class="ui-win__age">${age}</span></li>`;

  return `<div class="ui ui-panel ui-win" data-ui="window" data-open="Brouillon" data-work="Rendu" data-done="Exporté">
  <div class="ui-win__bar">
    <span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="ui-win__crumb">Deckhand <i>/</i> <b>Decks</b></span>
    <span class="ui-spacer"></span>
    <span class="ui-win__search" aria-hidden="true"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg><span class="ui-win__ph">Rechercher</span><span class="ui-kbd">/</span></span>
  </div>
  <div class="ui-win__body">
    <nav class="ui-win__side" aria-hidden="true">
      <span class="ui-win__nav is-on"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M2.5 9h3l1 1.5h3l1-1.5h3"/><path d="M2.5 9 4 3.5h8L13.5 9v3.5h-11z"/></svg>Tous<em>12</em></span>
      <span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M3 4h10v8H3z"/><path d="M3 7h10"/></svg>Modèles<em>8</em></span>
      <span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M8 3v7M5 7.5 8 10.5l3-3"/><path d="M3 12.5h10"/></svg>Exports<em>4</em></span>
      <span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M4 2.5h5l3 3v8H4z"/><path d="M9 2.5v3h3"/></svg>Brouillons<em>2</em></span>
      <span class="ui-win__label">Dossiers</span>
      <span class="ui-win__nav"><span class="ui-win__hash">#</span>Produit</span>
      <span class="ui-win__nav"><span class="ui-win__hash">#</span>École</span>
    </nav>
    <div class="ui-win__main">
      <div class="ui-win__cols" aria-hidden="true"><span>Deck</span><span>Sujet</span><span>Statut</span><span>Modifié</span></div>
      <ul class="ui-win__rows">
        ${row("PQ", 1, "Pitch Quotask", "12 slides · éditorial", "Brouillon", "", "2 h")}
        ${row("RS", 3, "Rapport de stage", "18 slides · PDF", "Brouillon", "", "hier")}
        ${row("CM", 4, "Cours IA — ML", "24 slides · schéma", "Exporté", "is-done", "lun")}
        ${row("Q4", 2, "Revue Q4", "9 slides", "Exporté", "is-done", "8 déc")}
        ${row("WL", 5, "Présentation Workless", "14 slides", "Brouillon", "", "5 déc")}
        ${row("SO", 3, "Soutenance", "20 slides", "Exporté", "is-done", "1 déc")}
      </ul>
    </div>
  </div>
</div>`;
}

function fragmentXearnStat(): string {
  return `<div class="ui ui-panel ui-stat" data-ui="stat" data-from="412" data-to="486" data-suffix="">
  <div class="ui-stat__head">
    <div class="ui-stat__top">
      <span class="ui-stat__label">Missions terminées</span>
      <span class="ui-stat__range">30 jours<svg class="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 6.5 3.5 3.5 3.5-3.5"/></svg></span>
    </div>
    <div class="ui-stat__line">
      <span class="ui-stat__num" data-stat-num>486</span>
      <span class="ui-chip ui-chip--plain ui-stat__delta"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 9.5v-7M3 5.5l3-3 3 3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>74</span>
      <span class="ui-stat__sub">vs. les 30 jours avant</span>
    </div>
  </div>
  <div class="ui-stat__chart">
    <svg class="ui-stat__svg" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
      <path class="ui-stat__grid" d="M0 30.5H400M0 60.5H400M0 90.5H400"/>
      <path class="ui-stat__cover" fill-rule="evenodd" d=""/>
      <g class="ui-stat__bars"><rect rx="3" x="0.00" y="49.04" width="21.14" height="70.96"/><rect rx="3" x="29.14" y="40.86" width="21.14" height="79.14"/><rect rx="3" x="58.29" y="44.95" width="21.14" height="75.05"/><rect rx="3" x="87.43" y="36.76" width="21.14" height="83.24"/><rect rx="3" x="116.57" y="42.22" width="21.14" height="77.78"/><rect rx="3" x="145.71" y="34.04" width="21.14" height="85.96"/><rect rx="3" x="174.86" y="38.13" width="21.14" height="81.87"/><rect rx="3" x="204.00" y="29.94" width="21.14" height="90.06"/><rect rx="3" x="233.14" y="35.40" width="21.14" height="84.60"/><rect rx="3" x="262.29" y="25.85" width="21.14" height="94.15"/><rect rx="3" x="291.43" y="31.31" width="21.14" height="88.69"/><rect rx="3" x="320.57" y="23.12" width="21.14" height="96.88"/><rect rx="3" x="349.71" y="27.21" width="21.14" height="92.79"/><rect rx="3" x="378.86" y="16.30" width="21.14" height="103.70"/></g>
    </svg>
    <div class="ui-stat__axis" aria-hidden="true"><span>18 nov</span><span>25 nov</span><span>Aujourd'hui</span></div>
  </div>
</div>`;
}

function fragmentHermesChat(): string {
  return `<div class="ui ui-panel ui-chat" data-ui="chat">
  <div class="ui-head">
    <span class="ui-agent" aria-hidden="true"></span>
    <div class="ui-title">Hermes</div>
    <span class="ui-chat__online">En ligne</span>
    <span class="ui-spacer"></span>
    <span class="ui-chat__tool" aria-hidden="true"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M3 8h10M8 3v10" transform="rotate(45 8 8)"/></svg></span>
  </div>
  <div class="ui-chat__body">
    <div class="ui-chat__day">Aujourd'hui, 09:41</div>
    <div class="ui-msg ui-msg--me" data-chat-q>
      <span class="ui-msg__text">Quelles PR sont encore en revue ?</span>
    </div>
    <div class="ui-msg ui-msg--bot" data-chat-a>
      <span class="ui-agent ui-msg__av" aria-hidden="true"></span>
      <span class="ui-msg__col">
        <span class="ui-chat__answer">Onze : <b>dreamcoder ×7</b>, aiohttp ×2, agno ×1, kana-dojo ×1. Chiffre mesuré ce matin.</span>
        <span class="ui-chat__srcs">
          <span class="ui-chat__src"><svg class="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5h5l3 3v8H4z"/><path d="M9 2.5v3h3"/></svg>stats.json</span>
          <span class="ui-chat__src"><svg class="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.5"/><path d="M8 5v3l2 1.5"/></svg>Relevé du jour</span>
        </span>
      </span>
    </div>
    <div class="ui-msg ui-msg--me">
      <span class="ui-msg__text">Parfait, garde-le pour le rapport.</span>
    </div>
  </div>
  <div class="ui-chat__input">
    <span class="ui-chat__ph">Écrire un message</span>
    <span class="ui-chat__send" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14"><path d="M8 13V3.5M3.8 7.5 8 3.3l4.2 4.2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
  </div>
</div>`;
}

function fragmentDiffReview(): string {
  const code = (indent: string, inner: string) =>
    `<span class="ui-diff__code" data-i="1"><span class="ui-diff__ind">${indent}</span>${inner}</span>`;

  return `<div class="ui ui-panel ui-diff" data-ui="diff-review">
  <div class="ui-diff__head">
    <svg class="ui-icon ui-diff__fold" viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 6.25 3.5 3.5 3.5-3.5"/></svg>
    <span class="ui-diff__tool" aria-hidden="true"><img src="/assets/ui/icons/github.svg" alt=""></span>
    <span class="ui-diff__repo">iruzen-dono/memory-vault</span><i class="ui-diff__slash" aria-hidden="true">/</i>
    <span class="ui-diff__path"><span class="ui-diff__dir">src/vault/</span><b>pack.py</b></span>
    <span class="ui-spacer"></span>
    <span class="ui-diff__stat"><b class="is-add"><span class="ui-diff__was">+3</span><span class="ui-diff__now">+4</span></b><b class="is-del"><span class="ui-diff__was">&minus;2</span><span class="ui-diff__now">&minus;3</span></b><span class="ui-diff__bar" aria-hidden="true"><i class="is-add"></i><i class="is-add"></i><i class="is-add"></i><i class="is-del"></i><i class="is-del"></i></span></span>
  </div>
  <div class="ui-diff__hunk"><span>@@ -42,9 +42,10 @@</span> <em class="ui-diff__sig">def pack(session, out):</em></div>
  <div class="ui-diff__lines">
    <div class="ui-diff__ln"><i>42</i><i>42</i><span class="ui-diff__code" data-i="1"><span class="ui-diff__ind">    </span>entries = <span class="f">read_turns</span>(session)</span></div>
    <div class="ui-diff__ln is-del"><i>43</i><i></i><span class="ui-diff__code" data-i="1"><span class="ui-diff__ind">    </span><span class="k">while</span> len(out) &lt; <mark class="ui-diff__w"><span class="n">5</span></mark>:</span></div>
    <div class="ui-diff__ln is-add"><i></i><i>43</i><span class="ui-diff__code" data-i="1"><span class="ui-diff__ind">    </span><span class="k">while</span> len(out) &lt; <mark class="ui-diff__w">cfg.max_turns</mark>:</span></div>
    <div class="ui-diff__ln is-target" data-diff-target><i>44</i><i>44</i><span class="ui-diff__code" data-i="2"><span class="ui-diff__ind">        </span>text = <span class="f">open</span>(path).<span class="f">read</span>(<mark class="ui-diff__w"><span class="n">8000</span></mark>)</span></div>
    <div class="ui-diff__sug" data-diff-sug><div class="ui-diff__ln is-add"><i></i><i>44</i><span class="ui-diff__code" data-i="2"><span class="ui-diff__ind">        </span>text = path.<span class="f">read_text</span>(<mark class="ui-diff__w">encoding=<span class="s">"utf-8"</span></mark>)</span></div></div>
    <div class="ui-diff__thread">
      <div class="ui-diff__by">
        <span class="ui-avatar" data-tone="4">RV</span>
        <span class="ui-diff__name">Revue du dépôt</span>
        <span class="ui-diff__time">2m</span>
        <span class="ui-spacer"></span>
        <span class="ui-diff__act" data-diff-act>
          <button class="ui-btn ui-btn--sm ui-diff__apply" type="button" tabindex="-1" data-diff-apply><span class="ui-diff__lbl">Appliquer</span><i class="ui-diff__spin" aria-hidden="true"></i></button>
          <span class="ui-chip ui-diff__done"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 8.4 2.6 2.6L12 5.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>Appliqué</span>
        </span>
      </div>
      <div class="ui-diff__msg">Utilise <code>read_text(encoding="utf-8")</code> : sinon le pack casse sur Windows.</div>
    </div>
    <div class="ui-diff__ln"><i>45</i><i>45</i><span class="ui-diff__code" data-i="2"><span class="ui-diff__ind">        </span><span class="k">if</span> text: out.<span class="f">append</span>(text)</span></div>
    <div class="ui-diff__ln is-del"><i>46</i><i></i><span class="ui-diff__code" data-i="2"><span class="ui-diff__ind">        </span><span class="k">await</span> <span class="f">sleep</span>(<mark class="ui-diff__w"><span class="n">1000</span></mark>)</span></div>
    <div class="ui-diff__ln is-add"><i></i><i>46</i><span class="ui-diff__code" data-i="2"><span class="ui-diff__ind">        </span><span class="k">await</span> <span class="f">sleep</span>(<mark class="ui-diff__w"><span class="f">backoff</span>(i, cfg.base_ms)</mark>)</span></div>
    <div class="ui-diff__ln is-add"><i></i><i>47</i><span class="ui-diff__code" data-i="2"><span class="ui-diff__ind">        </span>log.<span class="f">warn</span>(<span class="s">"retry"</span>, i)</span></div>
  </div>
</div>`;
}

function fragmentCvDoc(): string {
  return `<div class="ui ui-doc" data-ui="doc">
  <article class="ui-doc__page">
    <div class="ui-doc__label">CV · Jules Zhou · une page</div>
    <div class="ui-doc__title">Recherche de stage</div>
    <div class="ui-doc__text">Développeur full-stack, étudiant en licence IA &amp; Big Data à Lomé. <mark class="ui-doc__mark is-on">Disponible à Lomé ou à distance</mark>.</div>
    <div class="ui-doc__text">Projets : <mark class="ui-doc__mark" data-kind="Vérifié" data-msg="Six dépôts publics sur github.com/iruzen-dono." data-where="GitHub · 6 projets">six dépôts publics</mark>, dont Workless, memory-vault et Deckhand.</div>
    <div class="ui-doc__text">Open source : <mark class="ui-doc__mark" data-kind="Mesuré" data-msg="36 PR mergées sur 94 envoyées, dans 10 dépôts externes." data-where="stats.json, chaque jour">36 correctifs mergés</mark> dans 10 dépôts externes.</div>
    <div class="ui-doc__text">Formation : Collège de Paris Supérieur, puis Ascencia Keyce Togo.</div>
  </article>
  <aside class="ui-doc__note ui-panel is-on" aria-live="polite">
    <div class="ui-doc__kind"><span class="ui-doc__dot"></span><span data-doc-kind>Stage</span></div>
    <div class="ui-doc__msg" data-doc-msg>Disponible à Lomé ou à distance.</div>
    <div class="ui-doc__where" data-doc-where>Profil · CV</div>
  </aside>
</div>`;
}

/* ── page assembly ────────────────────────────────────── */
export function renderHomePage(stats: OssStats): string {
  return `
<script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>
<script>document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)</script>
${renderNav()}
<main id="top">
${renderHero(stats)}
${renderTravaux()}
${renderBilan(stats)}
${renderParcours()}
${renderQuestions()}
${renderContributions(stats)}
${renderMethode()}
</main>
${renderFooter()}`;
}
