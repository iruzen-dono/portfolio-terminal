import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        alignItems: "center",
        background: "#dfdedb",
        color: "#26251e",
        fontFamily:
          '"Familjen Grotesk", system-ui, -apple-system, "Segoe UI", sans-serif',
        padding: "24px",
      }}
    >
      <div style={{ maxWidth: "600px" }}>
        <p
          style={{
            fontFamily: '"IBM Plex Mono", ui-monospace, monospace',
            fontSize: "13px",
            letterSpacing: "0.04em",
            margin: 0,
            color: "#5a5850",
          }}
        >
          404
        </p>
        <h1
          style={{
            fontSize: "clamp(32px, 6vw, 48px)",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            fontWeight: 400,
            margin: "12px 0 16px",
          }}
        >
          Cette page n&apos;existe pas.
        </h1>
        <p style={{ fontSize: "17px", lineHeight: 1.5, margin: 0, color: "#3d3c36" }}>
          L&apos;adresse demandée ne correspond à aucune page du portfolio.
        </p>
        <p style={{ marginTop: "24px", display: "flex", gap: "20px", fontSize: "16px" }}>
          <Link href="/" style={{ color: "#2456d6" }}>
            Retour à l&apos;accueil
          </Link>
          <Link href="/profil" style={{ color: "#2456d6" }}>
            Profil
          </Link>
        </p>
      </div>
    </main>
  );
}
