import { useRef } from "react";
import { IMG } from "../assets";

export function About() {
  const portrait = useRef<HTMLDivElement>(null);
  const scrim = (x: number, y: number) => {
    const box = portrait.current;
    if (!box) return;
    const r = box.getBoundingClientRect();
    box.style.setProperty("--ax", `${(x - r.left).toFixed(1)}px`);
    box.style.setProperty("--ay", `${(y - r.top).toFixed(1)}px`);
  };

  return (
    <>
<section id="about" className="band-dark">
  <div className="container">
    <div className="sec-title reveal">
      <h2>About Me</h2>
    </div>
    <div className="about3">
      <div className="about-left reveal">
        <h3><span className="blue">Hi, I'm</span>Luky Irfandi</h3>
        <p className="about-role">Web Developer &amp; IoT Engineer<br />Malang, Indonesia</p>
        <a className="btn btn-primary" href="PORTOFOLIO-HRD.pdf" target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" /></svg>
          View CV
        </a>
      </div>

      <div className="reveal">
        <div
          className="about-portrait"
          id="aboutPortrait"
          ref={portrait}
          aria-label="Foto Luky Irfandi dengan efek reveal interaktif"
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse") return;
            scrim(e.clientX, e.clientY);
            portrait.current?.classList.add("reveal-active");
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") portrait.current?.classList.remove("reveal-active");
          }}
          onClick={(e) => {
            const r = portrait.current?.getBoundingClientRect();
            scrim(e.clientX || (r ? r.left + r.width / 2 : 0), e.clientY || (r ? r.top + r.height / 2 : 0));
            portrait.current?.classList.toggle("reveal-active");
          }}
        >
          <img src={IMG.portraitCard} alt="Foto Luky Irfandi" loading="lazy" />
          <img className="portrait-alt" src={IMG.portraitCard} alt="" aria-hidden="true" loading="lazy" />
        </div>
        <div className="about-portrait-hint">Arahkan kursor / ketuk foto untuk efek blueprint reveal</div>
      </div>

      <div className="about-right reveal">
        <p>Siswa SMKN 11 Malang jurusan Sistem Informasi Jaringan dan Aplikasi (SIJA). Fokus pada pengembangan web dan sistem embedded — membangun solusi nyata dari kode, rangkaian, sampai produk yang dicetak 3D.</p>
        <a className="btn btn-primary" href="#work">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="m8 9-4 3 4 3M16 9l4 3-4 3M13 5l-2 14" /></svg>
          View Projects
        </a>
      </div>
    </div>
  </div>
</section>
    </>
  );
}
