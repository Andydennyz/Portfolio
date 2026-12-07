import { useState } from "react";
export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Digital Headquarters home">
          Digital Headquarters
        </a>

        <button
          className="menu-button"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          Menu
        </button>

        <nav
          id="primary-navigation"
          className={isMenuOpen ? "navigation navigation--open" : "navigation"}
          aria-label="Primary navigation"
        >
          <a href="#overview">Overview</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section id="top" className="hero">
        <p className="eyebrow">Digital Headquarters</p>
        <h1>Building better digital experiences.</h1>
        <p className="hero-copy">
          A central place for ideas, projects, and work that moves businesses forward.
        </p>
        <a className="primary-action" href="#projects">
          View projects
        </a>
      </section>

      <section id="overview" className="section">
        <h2>Overview</h2>
        <p>
          Welcome to the headquarters. Explore current work, services, and ways to
          collaborate.
        </p>
      </section>

      <section id="projects" className="section">
        <h2>Projects</h2>
        <div className="project-grid">
          <article className="project-card">
            <h3>Portfolio</h3>
            <p>Selected work and case studies.</p>
          </article>
          <article className="project-card">
            <h3>Digital Products</h3>
            <p>Websites and applications designed for real users.</p>
          </article>
          <article className="project-card">
            <h3>Creative Work</h3>
            <p>Design experiments and visual concepts.</p>
          </article>
        </div>
      </section>

      <section id="contact" className="section contact">
        <h2>Start a conversation</h2>
        <a className="primary-action" href="mailto:hello@example.com">
          Get in touch
        </a>
      </section>
    </main>
  );
}
