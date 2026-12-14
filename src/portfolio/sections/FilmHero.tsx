import { StoneHouseScrollHero } from "@/components/ui/stone-house-scroll-hero";

/* The opening shot: the film runs behind the real hero, and the camera move
   is the only thing the film contributes. The house, the place and the copy
   the component ships with are not rendered — they are somebody else's
   fiction. The credit says where the footage comes from. */
export function FilmHero() {
  return (
    <div id="home" className="film-hero">
      <StoneHouseScrollHero mode="backdrop">
        <div className="film-copy">
          <div className="hero-inner">
            <h1 className="reveal">
              WELCOME TO MY<span className="line2">PORTFOLIO</span>
            </h1>
            <div className="hero-meta">
              <p className="hero-ident">
                <strong>Luky Irfandi</strong> — Web Developer &amp; IoT · SMKN 11 Malang
              </p>
              <div className="hero-cta">
                <a href="#work" className="btn btn-primary">
                  View Portfolio
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
                <a href="#contact" className="btn btn-ghost">
                  Contact Me
                </a>
              </div>
            </div>
          </div>
          <span className="film-credit">Film latar: demo Stone House · 21st.dev</span>
          <span className="film-scroll" aria-hidden="true">
            Scroll
          </span>
        </div>
      </StoneHouseScrollHero>
    </div>
  );
}
