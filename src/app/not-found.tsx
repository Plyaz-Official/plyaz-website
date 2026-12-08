export default function MarketingNotFound() {
  return <section className="missing">
    <img src="/media/closing-floodlights.webp" alt="" />
    <main className="wrap">
      <span className="eyebrow" style={{ color: "var(--color-flame-1)", marginBottom: "0.75rem" }}>404 / FLAG UP</span>
      <h1>Offside.</h1>
      <p style={{ maxWidth: "40ch", marginTop: "0.75rem", opacity: 0.82 }}>This page has stepped past the last defender or moved to the main app.</p>
      <div className="actions">
        <a className="button hot" href="/">Back to PLYAZ</a>
        <a className="button closing-secondary" href="/how-it-works">Explore the guide</a>
      </div>
    </main>
  </section>;
}
