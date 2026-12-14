export function Hero() {
  return (
    <>
<header id="home" className="hero">
  <div className="hero-bg" aria-hidden="true"></div>
  <div className="hero-shade" aria-hidden="true"></div>
  <div className="hero-inner">
    <h1 className="reveal">WELCOME TO MY<span className="line2">PORTFOLIO</span></h1>
    <div className="hero-meta reveal">
      <p className="hero-ident"><strong>Luky Irfandi</strong> — Web Developer &amp; IoT · SMKN 11 Malang</p>
      <div className="hero-cta">
        <a href="#work" className="btn btn-primary">
          View Portfolio
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
        <a href="#contact" className="btn btn-ghost">Contact Me</a>
      </div>
    </div>
  </div>
  <div className="hero-ridge" aria-hidden="true"></div>
  <div className="hero-fg-depth" aria-hidden="true"></div>
</header>
    </>
  );
}
