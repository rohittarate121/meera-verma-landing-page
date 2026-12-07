import React, { useState } from "react";
import content from "./content.json";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header" id="home">
      <div className="container header-inner">
        <a href="#home" className="brand">
          <img src="/logo.svg" alt="Meera Verma" />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          // aria-label="Toggle navigation menu"
          type="button"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav
          id="main-navigation"
          className={`navigation ${menuOpen ? "open" : ""}`}
        >
          {content.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-content">
          <span className="eyebrow">{content.eyebrow}</span>

          <h1>{content.headline}</h1>

          <p>{content.intro}</p>

          <a className="primary-button" href={content.cta.href}>
            {content.cta.label}
            <span aria-hidden="true"> →</span>
          </a>
        </div>

        <div className="hero-image">
          <img
            src="/hero.svg"
            alt="Illustration representing practical learning and personal growth"
          />
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="features section-padding" id="features">
      <div className="container">
        <div className="section-heading">
          <h2>{content.features_heading}</h2>
          <p>{content.features_intro}</p>
        </div>

        <div className="feature-grid">
          {content.features.map((feature) => (
            <article className="feature-card" key={feature.number}>
              <span className="feature-number">{feature.number}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClosingSection() {
  return (
    <section className="closing-section" id="get-started">
      <div className="container closing-content">
        <h2>{content.closing_heading}</h2>
        <p>{content.closing_copy}</p>

        <a className="primary-button" href={content.closing_cta.href}>
          {content.closing_cta.label}
          <span aria-hidden="true"> →</span>
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>{content.footer}</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <ClosingSection />
      </main>
      <Footer />
    </>
  );
}
