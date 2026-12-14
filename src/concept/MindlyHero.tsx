import { useEffect, type CSSProperties } from "react";
import { IMG, PORTRAIT_CUTOUT } from "@/portfolio/assets";
import { PROJECTS } from "@/portfolio/data";
import "./mindly.css";

/** Folder yang mengorbit potret. Judul, kategori, dan gambarnya diambil dari
    data.ts — bukan karangan — jadi kalau proyeknya dihapus lewat admin,
    foldernya ikut hilang. */
const ORBIT_SOURCE = [
  { title: "Kepemimpinan dan Manajemen Tim Esports Free Fire", label: "Esports FF" },
  { title: "Pengelolaan Usaha KOPI LOYO", label: "KOPI LOYO" },
  { title: "Pengembangan Website UMKM dengan Fitur Layanan Pelanggan", label: "Website UMKM" },
  { title: "3D Printing & Desain Kustom (Gantungan Kunci & Merchandise)", label: "3D Printing" },
  { title: "Produksi Radio Vintage & Speaker Bluetooth Kustom", label: "Radio Vintage" },
  { title: "Sistem Smart Farming & Irigasi Otomatis (ESP32)", label: "Smart Farming" },
  { title: "LUXKY RC Spray Car (SprayBot)", label: "SprayBot" },
  { title: "Lithophane 3D from Photo", label: "Lithophane" },
];

const ORBIT = ORBIT_SOURCE.flatMap(({ title, label }, index) => {
  const project = PROJECTS.find((p) => p.title === title);
  return project
    ? [{
        label,
        title: project.title,
        cat: project.cat,
        img: project.img,
        tile: index === 0 || index === 3 || index === 6,
      }]
    : [];
});

const WHATSAPP =
  "https://wa.me/6285755970913?text=Halo%20Luky%2C%20saya%20mau%20ngobrol%20soal%20proyek.";

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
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

function FolderGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path
        d="M3 7.2a2 2 0 0 1 2-2h4.2l2 2H19a2 2 0 0 1 2 2v8.6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7.2Z"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Sparkle() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="m12 2 2.1 7.9L22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1L12 2Z" />
    </svg>
  );
}

/**
 * Design study: orbit hero inspired by floo.design / 21st.dev, rebuilt with
 * Luky's own projects, copy, and portrait. The project cards form a tilted
 * glass ring around the portrait; two honest note cards explain the work.
 * It lives behind ?konsep=1 so the live portfolio stays untouched.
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
              <path id="mh-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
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
          <div className="mh-stage-halo" aria-hidden="true" />

          <svg className="mh-wires" viewBox="0 0 1200 820" preserveAspectRatio="none" aria-hidden="true">
            <path
              className="mh-wire mh-wire--left"
              pathLength="1"
              d="M214 2 C 264 2 272 128 302 214"
            />
            <path
              className="mh-wire mh-wire--right"
              pathLength="1"
              d="M926 16 C 896 16 880 130 860 220"
            />
          </svg>

          <a className="mh-note-card mh-note-card--left" href="./#work">
            <span className="mh-note-icon" aria-hidden="true">
              <FolderGlyph />
            </span>
            <span className="mh-note-kicker">Portofolio</span>
            <strong>15 proyek nyata</strong>
            <span className="mh-note-text">Web, IoT, dan hardware — dibangun lalu diuji.</span>
          </a>

          <a
            className="mh-note-card mh-note-card--right"
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="mh-note-people" aria-hidden="true">
              <span className="mh-note-dot" />
              Malang, ID
            </span>
            <strong>Terbuka untuk proyek</strong>
            <span className="mh-note-text">Web, IoT, dan hardware. Ngobrol dulu, tanpa komitmen.</span>
          </a>

          <div className="mh-orbit-3d">
            <div className="mh-orbit-deck">
              <div className="mh-orbit-lines" aria-hidden="true" />

              <div className="mh-orbit">
                {ORBIT.map((item, index) => {
                  const angle = (index / ORBIT.length) * Math.PI * 2 - Math.PI / 2;
                  const x = 50 + Math.cos(angle) * 38;
                  const y = 48 + Math.sin(angle) * 28;
                  const front = Math.sin(angle) > -0.05;
                  /* Kartu di kiri/kanan diputar sedikit ke arah potret supaya
                     terasa melingkar, bukan sekadar ditempel di bidang datar. */
                  const turn = -Math.cos(angle) * 22;
                  const roll = Math.cos(angle) * 4;
                  const depth = front ? 30 : -40;
                  const style = {
                    left: `${x}%`,
                    top: `${y}%`,
                    "--mh-turn": `${turn.toFixed(2)}deg`,
                    "--mh-roll": `${roll.toFixed(2)}deg`,
                    "--mh-depth": `${depth}px`,
                    "--mh-scale": front ? 1 : 0.94,
                    zIndex: front ? 3 : 2,
                  } as CSSProperties;

                  return (
                    <a
                      key={item.title}
                      className={`mh-folder ${item.tile ? "is-tile" : "is-note"} ${
                        front ? "is-front" : "is-back"
                      }`}
                      style={style}
                      href="./#work"
                      aria-label={`${item.title} — ${item.cat}`}
                    >
                      <span className="mh-folder-tab" aria-hidden="true" />
                      <span className="mh-folder-inner">
                        {item.img ? (
                          <span className="mh-folder-thumb" aria-hidden="true">
                            <img src={item.img} alt="" width="96" height="96" loading="lazy" />
                          </span>
                        ) : (
                          <span className="mh-folder-glyph" aria-hidden="true">
                            <FolderGlyph />
                          </span>
                        )}
                        <span className="mh-folder-copy">
                          <span className="mh-folder-cat">{item.cat}</span>
                          <span className="mh-folder-label">{item.label}</span>
                        </span>
                        <span className="mh-folder-num" aria-hidden="true">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <figure className={`mh-portrait ${PORTRAIT_CUTOUT ? "is-cutout" : "is-photo"}`}>
            <span className="mh-portrait-chip">Portofolio 2026</span>
            <img
              src={PORTRAIT_CUTOUT ?? IMG.portraitCard}
              alt="Luky Irfandi"
              width={PORTRAIT_CUTOUT ? undefined : 480}
              height={PORTRAIT_CUTOUT ? undefined : 640}
            />
            <figcaption>Luky Irfandi — Web &amp; IoT</figcaption>
          </figure>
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
            <Sparkle />
            Sedikit teori.
            <br />
            Banyak bukti.
          </p>
        </div>
      </section>

      <footer className="mh-note">
        <span>Konsep tampilan · belum menjadi tampilan utama</span>
        <a href="./">← Kembali ke portofolio aktif</a>
      </footer>
    </main>
  );
}
