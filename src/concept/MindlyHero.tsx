import { useEffect } from "react";
import { IMG, PORTRAIT_CUTOUT } from "@/portfolio/assets";
import "./mindly.css";

const WHATSAPP =
  "https://wa.me/6285755970913?text=Halo%20Luky%2C%20saya%20mau%20ngobrol%20soal%20proyek.";

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Spark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path
        d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Chat() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path
        d="M21 11.5a8.4 8.4 0 0 1-8.5 8.5 8.9 8.9 0 0 1-3.9-.9L3 21l1.9-5.1A8.4 8.4 0 0 1 4 11.5 8.4 8.4 0 0 1 12.5 3 8.4 8.4 0 0 1 21 11.5Z"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Star() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="m12 2 2.1 7.9L22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1L12 2Z" />
    </svg>
  );
}

/**
 * Design study: the Mindly landing page translated to Luky's portfolio.
 * Light, editorial, floating evidence cards — every claim here comes from
 * data.ts. It lives behind ?konsep=1 so the live v8.0.2 stays untouched.
 */
export default function MindlyHero() {
  useEffect(() => {
    const previous = document.title;
    document.title = "Konsep tampilan — Luky Irfandi";
    document.body.classList.add("mh-body");
    window.scrollTo(0, 0);
    return () => {
      document.title = previous;
      document.body.classList.remove("mh-body");
    };
  }, []);

  return (
    <main className="mh">
      <div className="mh-grain" aria-hidden="true" />
      <div className="mh-contours" aria-hidden="true" />

      <header className="mh-head">
        <a className="mh-logo" href="./">
          Luky Irfandi<span>.</span>
        </a>
        <nav className="mh-nav" aria-label="Navigasi konsep">
          <a href="./#work">Karya</a>
          <a href="./#about">Tentang</a>
          <a href="./#skill">Keahlian</a>
          <a href="./#contact">Kontak</a>
        </nav>
        <a className="mh-head-cta" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
          Ngobrol
          <Arrow />
        </a>
      </header>

      <section className="mh-hero" aria-labelledby="mh-title">
        <div className="mh-badge" aria-hidden="true">
          <svg viewBox="0 0 120 120">
            <defs>
              <path
                id="mh-circle"
                d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
              />
            </defs>
            <text>
              <textPath href="#mh-circle" startOffset="0">
                WEB · IOT · 3D · KREATIF ·
              </textPath>
            </text>
          </svg>
        </div>

        <p className="mh-kicker">
          <span className="mh-kicker-line" aria-hidden="true" />
          Portofolio 2026 · Malang
        </p>

        <h1 className="mh-title" id="mh-title">
          <span className="mh-line">Ide menjadi</span>
          <span className="mh-line mh-line--italic">karya nyata.</span>
        </h1>

        <p className="mh-sub">
          Web, IoT, dan hardware. 15 proyek yang dibangun, diuji, dan didokumentasikan
          sendiri — dari dashboard smart farming sampai kopi yang benar-benar dijual.
        </p>

        <div className="mh-actions">
          <a className="mh-btn mh-btn--dark" href="./#work">
            Lihat karya
            <Arrow />
          </a>
          <a
            className="mh-btn mh-btn--ghost"
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Chat />
            WhatsApp
          </a>
        </div>

        <div className="mh-stage">
          <svg className="mh-wires" viewBox="0 0 1000 420" preserveAspectRatio="none" aria-hidden="true">
            <path d="M212 118 C 300 128, 340 158, 424 168" />
            <path d="M258 336 C 330 332, 372 324, 430 312" />
            <path d="M788 104 C 710 116, 664 148, 586 158" />
            <path d="M760 330 C 700 328, 648 322, 588 314" />
          </svg>

          <div className="mh-glass mh-glass--left" aria-hidden="true" />
          <div className="mh-glass mh-glass--right" aria-hidden="true" />

          <article className="mh-float mh-float--a">
            <span className="mh-ico">
              <Spark />
            </span>
            <h2>15 proyek</h2>
            <p>Web, IoT, 3D, dan bisnis.</p>
          </article>

          <article className="mh-float mh-float--b">
            <img src={IMG.kopiLoyo} alt="" width="480" height="640" />
            <div>
              <h2>KOPI LOYO</h2>
              <p>Bisnis F&amp;B — owner.</p>
            </div>
          </article>

          <article className="mh-float mh-float--c">
            <img src={IMG.smartfarm} alt="" width="640" height="631" />
            <div>
              <h2>Smart farming</h2>
              <p>ESP32 · 4 zona · live.</p>
            </div>
            <span className="mh-live" aria-label="Status: berjalan" />
          </article>

          <article className="mh-float mh-float--d">
            <span className="mh-ico mh-ico--star">
              <Star />
            </span>
            <h2>Kapten esports</h2>
            <p>FFML Nusantara · CSWL.</p>
          </article>

          <figure className={`mh-portrait ${PORTRAIT_CUTOUT ? "is-cutout" : "is-photo"}`}>
            <span className="mh-portrait-chip">Portofolio 2026</span>
            <img
              src={PORTRAIT_CUTOUT ?? IMG.portraitCard}
              alt="Luky Irfandi"
              width={PORTRAIT_CUTOUT ? undefined : 480}
              height={PORTRAIT_CUTOUT ? undefined : 480}
            />
            <figcaption>Luky Irfandi — Web &amp; IoT</figcaption>
          </figure>
        </div>

        <div className="mh-mobile-cards">
          <article className="mh-float">
            <span className="mh-ico">
              <Spark />
            </span>
            <h2>15 proyek</h2>
            <p>Web, IoT, 3D, dan bisnis.</p>
          </article>
          <article className="mh-float">
            <img src={IMG.smartfarm} alt="" width="640" height="631" />
            <div>
              <h2>Smart farming</h2>
              <p>ESP32 · 4 zona · live.</p>
            </div>
          </article>
        </div>

        <div className="mh-foot">
          <div className="mh-trust">
            <span className="mh-trust-label">Dipakai &amp; diuji di</span>
            <ul>
              <li>UPT PTKK Jakarta</li>
              <li>SMKN 11 Malang</li>
              <li>KOPI LOYO</li>
            </ul>
          </div>
          <p className="mh-quote">
            <Star />
            Sedikit teori.
            <br />
            Banyak bukti.
          </p>
        </div>
      </section>

      <footer className="mh-note">
        <span>Konsep tampilan · belum menggantikan v8.0.2</span>
        <a href="./">← Kembali ke portofolio aktif</a>
      </footer>
    </main>
  );
}
