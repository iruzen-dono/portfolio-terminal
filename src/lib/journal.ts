/* ─────────────────────────────────────────────────────
   Journal — le log public du portfolio : releases de
   Workless, refontes du site, contributions OSS.
   Ajouter une entrée en tête (date ISO, la plus récente
   d'abord). Pas de date future, pas de chiffre inventé :
   ce qui est écrit ici est daté par les commits.
   ───────────────────────────────────────────────────── */

export type JournalKind = "release" | "site" | "oss";

export interface JournalEntry {
  /** ISO date (YYYY-MM-DD) */
  date: string;
  kind: JournalKind;
  title: string;
  body?: string;
  href?: string;
  external?: boolean;
}

export const JOURNAL: JournalEntry[] = [
  {
    date: "2027-01-02",
    kind: "site",
    title: "Le site parle anglais — miroir /en, étude Memory Vault, preuves, RSS",
    body: "L'overview, les études et le journal existent en anglais (/en, /en/projects/[slug], /en/journal, /en/proofs) avec un switch FR/EN et les hreflang ; nouvelle étude Memory Vault ; /preuves réunit les chiffres mesurés (PR, PyPI, CI Workless) ; le journal a son flux RSS et une image OG par entrée ; la CI passe Lighthouse et vérifie les liens internes.",
    href: "/en",
  },
  {
    date: "2027-01-01",
    kind: "release",
    title: "Workless 1.5.0 — invitations testées de bout en bout, déploiement documenté",
    body: "L'invitation expirée reste visible et révocable ; docs/deploy.md (source + APP_KEY, domaine, TLS, backups, rollback, /up, métriques) ; e2e complet admin → lien → register → rejoindre → dashboard, a11y axe de /invite/{token} ; FRONTEND_URL manquait au compose. 93 routes, 673 tests (2 797 assertions).",
    href: "/projects/workless",
  },
  {
    date: "2026-12-30",
    kind: "release",
    title: "Workless 1.4.0 — la passe design",
    body: "Carte de santé du dernier run sur le builder, View Transitions dans le dashboard, file d'attention en tête du Tableau, états vides harmonisés, pages Équipe et Cockpit côté desktop.",
    href: "/projects/workless",
  },
  {
    date: "2026-12-30",
    kind: "release",
    title: "Workless 1.3.0 — invitations par lien",
    body: "POST /api/invitations (token SHA-256, 7 jours, montré une fois), page publique /invite/{token}, acceptation, révocation, renommage d'espace.",
    href: "/projects/workless",
  },
  {
    date: "2026-12-30",
    kind: "release",
    title: "Workless 1.2.9 — membres & espaces",
    body: "Invitation par e-mail d'un compte existant, rôles admin / member, sélecteur d'espace (current_workspace_id), page /dashboard/members. Six routes de plus, 87 au total — 656 tests.",
    href: "/projects/workless",
  },
  {
    date: "2026-12-30",
    kind: "site",
    title: "Le site bouge — transitions, démo scrubbée, en direct, ⌘K v2",
    body: "Le titre d'une carte s'envole vers l'étude (View Transitions), la démo Workless se déroule au scroll, une ligne « en direct » (heure de Lomé, dernière release, dernier push), la palette ⌘K gagne un aperçu et des actions — et cette page /journal.",
    href: "/",
  },
  {
    date: "2026-12-30",
    kind: "site",
    title: "Workless en avant partout",
    body: "Ligne « Projet principal » sous le hero, badge sur la carte et sur l'étude, Workless premier du CV, chiffres à jour (656 tests, 87 routes, v1.2.9).",
    href: "/projects/workless",
  },
  {
    date: "2026-12-30",
    kind: "release",
    title: "Workless 1.2.8 — audit Composer au vert",
    body: "egulias 4.0.7, commonmark 2.13.0, nette/utils 4.1.7, predis 3.9.0 ; les trois PR Dependabot suivantes passent.",
    href: "https://github.com/iruzen-dono/workless/releases",
    external: true,
  },
  {
    date: "2026-12-27",
    kind: "release",
    title: "Workless 1.2.7 — mot de passe oublié",
    body: "/forgot-password et /reset-password, lien à usage unique (60 min), toutes les sessions révoquées ; 81 routes.",
    href: "https://github.com/iruzen-dono/workless/releases",
    external: true,
  },
  {
    date: "2026-12-27",
    kind: "site",
    title: "Études de cas Deckhand et Project Oracle, /profil en anglais",
    body: "Deux études de plus, OG et JSON-LD par page, skip link, contrastes, démo Oracle en vidéo, commande terminal `case`.",
    href: "/projects/deckhand",
  },
  {
    date: "2026-12-26",
    kind: "site",
    title: "Intro de démarrage, sitemap, robots, 404",
    body: "Rideau d'ouverture compté 000 → 100, vraies routes sitemap.xml et robots.txt, 404 refaite, reduced-motion SSR-safe, CLS à 0.",
    href: "/",
  },
  {
    date: "2026-12-25",
    kind: "site",
    title: "Terminal v2.0 et vue d'ensemble en scroll cinema",
    body: "Fond de glyphes, bannière ASCII, révélation décryptée ; barre de progression, parallaxe, rail de sections et DAG Workless animé.",
    href: "/terminal",
  },
  {
    date: "2026-12-24",
    kind: "site",
    title: "Étude de cas Workless",
    body: "Une page /projects/[slug] avec cover, chiffres animés et « ce qu'il y a dedans ».",
    href: "/projects/workless",
  },
  {
    date: "2026-12-23",
    kind: "site",
    title: "Refonte — vue structurée par défaut, terminal switchable",
    body: "Le site passe d'un terminal unique à deux vues : l'overview structurée et le terminal interactif.",
    href: "/",
  },
];

export const JOURNAL_KIND_LABEL: Record<JournalKind, string> = {
  release: "Release",
  site: "Site",
  oss: "Open source",
};

/** Stable slug for an entry: `<date>-<ascii-title>` (used by /journal/og/[slug]). */
export function journalSlug(e: JournalEntry): string {
  const base = e.title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64)
    .replace(/-+$/, "");
  return `${e.date}-${base}`;
}
