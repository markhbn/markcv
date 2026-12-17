import { ArrowUpRight, Home, Move3d } from "lucide-react";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="ambient-noise" aria-hidden="true" />
      <div className="not-found-orbit not-found-orbit-one" aria-hidden="true" />
      <div className="not-found-orbit not-found-orbit-two" aria-hidden="true" />

      <header className="not-found-header">
        <a
          className="brand-lockup"
          href="/"
          aria-label="Return to Mark Hernan Nuñez portfolio home"
        >
          <span className="orbit-symbol" aria-hidden="true">
            <span className="orbit-square" />
            <span className="orbit-ring" />
            <span className="orbit-disc" />
          </span>
          <span className="brand-name">Mark Hernan Nuñez</span>
        </a>
        <span className="not-found-status">
          <span className="availability-dot" /> Route not mapped
        </span>
      </header>

      <section className="not-found-content" aria-labelledby="not-found-title">
        <div className="not-found-index" aria-hidden="true">
          <span>ERR</span>
          <strong>404</strong>
        </div>
        <div className="not-found-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" /> Signal interrupted
          </p>
          <h1 id="not-found-title">
            This page
            <br />
            <em>isn&apos;t in the system.</em>
          </h1>
          <p className="not-found-description">
            The route you followed does not exist or may have moved. The useful
            parts are still here—start again from the portfolio home.
          </p>
          <a className="button button-primary" href="/">
            <Home size={17} />
            Return home
            <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      <footer className="not-found-footer">
        <span>Mark Hernan B. Nuñez / Information Technology</span>
        <span className="not-found-footer-hint">
          <Move3d size={14} /> Keep exploring
        </span>
      </footer>
    </main>
  );
}
