import { useCallback, useEffect, useState } from "react";
import "./portfolio.css";
import { PROJECTS, TAB_META, type TabKey } from "./data";
import { Nav } from "./sections/Nav";
import { FilmHero } from "./sections/FilmHero";
import { About } from "./sections/About";
import { Journey } from "./sections/Journey";
import { Skill } from "./sections/Skill";
import { Work } from "./sections/Work";
import { Transition } from "./sections/Transition";
import { Detail } from "./sections/Detail";
import { Gallery } from "./sections/Gallery";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";
import { Modal } from "./sections/Modal";

/* Where a section sends the marker in the nav. Several sections share one
   menu item, so the map is not one section to one link. */
const TRACK: readonly { id: string; link: string }[] = [
  { id: "home", link: "home" },
  { id: "about", link: "about" },
  { id: "journey", link: "about" },
  { id: "skill", link: "about" },
  { id: "work", link: "work" },
  { id: "detail", link: "work" },
  { id: "gallery", link: "work" },
  { id: "contact", link: "contact" },
];

const reduced = () =>
  typeof window !== "undefined" &&
  !!window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function PortfolioPage() {
  const [tab, setTab] = useState<TabKey>("projects");
  const [openProject, setOpenProject] = useState<number | null>(null);

  /* Progress, the active menu item, the mascot that rides it, the light/dark
     state of the nav, and the PORTOFOLIO curtain. All of it is one rAF pass
     on scroll, so the page never writes layout more than once a frame. */
  useEffect(() => {
    const progress = document.getElementById("progress");
    const nav = document.getElementById("mainNav");
    const mascot = document.getElementById("navMascot");
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("#navLinks a"));
    const zoomStage = document.getElementById("zoomStage");
    const zoomWord = document.getElementById("zoomWord");
    const zoomVeil = document.getElementById("zoomVeil");
    const zoomGlow = document.getElementById("zoomGlow");
    const zoomCaption = document.getElementById("zoomCaption");
    const detail = document.getElementById("detail");
    const calm = reduced();

    const positionMascot = () => {
      const active = links.find((a) => a.classList.contains("active"));
      if (!active || !nav || !mascot) return;
      const nr = nav.getBoundingClientRect();
      const ar = active.getBoundingClientRect();
      if (!nr.width || !ar.width) return;
      const x = ar.left - nr.left + ar.width / 2 - mascot.offsetWidth / 2;
      nav.style.setProperty("--mx-pos", `${Math.max(8, x).toFixed(1)}px`);
    };

    let frame = 0;
    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const y = window.scrollY || root.scrollTop || 0;
      const max = root.scrollHeight - root.clientHeight;
      if (progress) progress.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;

      let active = "home";
      for (const item of TRACK) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= y + 150) active = item.link;
      }
      let moved = false;
      for (const a of links) {
        const match = a.getAttribute("href") === `#${active}`;
        if (a.classList.contains("active") !== match) moved = true;
        a.classList.toggle("active", match);
      }
      if (moved) positionMascot();

      let zoomP = -1;
      if (zoomStage) {
        const r = zoomStage.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        if (r.bottom <= 0) zoomP = 1;
        else if (r.top >= vh) zoomP = 0;
        else zoomP = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - vh)));

        if (!calm && zoomWord) {
          const ease = (t: number) => t * t * (3 - 2 * t);
          const grow = ease(Math.min(1, zoomP / 0.78));
          const wordO = zoomP <= 0.7 ? 1 : Math.max(0, 1 - (zoomP - 0.7) / 0.22);
          const veil = ease(Math.max(0, Math.min(1, (zoomP - 0.46) / 0.42)));
          const capO = Math.max(0, 1 - zoomP / 0.2);
          const glowO = Math.max(0, 0.9 - veil * 1.05);
          zoomWord.style.setProperty("--zoom-s", (1 + grow * 6.4).toFixed(3));
          zoomWord.style.setProperty("--zoom-o", wordO.toFixed(3));
          zoomVeil?.style.setProperty("--veil-o", veil.toFixed(3));
          zoomGlow?.style.setProperty("--glow-o", glowO.toFixed(3));
          zoomCaption?.style.setProperty("--cap-o", capO.toFixed(3));
        }
      }

      if (detail && nav) {
        const onLight = zoomP >= 0.55 || y + 64 >= detail.offsetTop;
        nav.classList.toggle("on-light", onLight);
      }
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    requestAnimationFrame(positionMascot);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  /* Reveal on approach. The class that hides the blocks is only added once
     the observer exists, so a browser without one shows the page plain
     rather than blank. */
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    root.classList.add("js-anim");

    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -4% 0px" },
    );
    const reveal = Array.from(document.querySelectorAll(".reveal"));
    reveal.forEach((el) => io.observe(el));
    const after = window.setTimeout(() => {
      document.querySelectorAll(".reveal:not(.in)").forEach((el) => el.classList.add("in"));
    }, 1400);

    const grid = document.getElementById("polaroidGrid");
    let gridIo: IntersectionObserver | null = null;
    if (grid) {
      gridIo = new IntersectionObserver(
        (entries) => {
          for (const en of entries) {
            if (!en.isIntersecting) continue;
            grid.classList.add("bloom");
            gridIo?.disconnect();
          }
        },
        { threshold: 0.15 },
      );
      gridIo.observe(grid);
    }
    const bloom = window.setTimeout(() => grid?.classList.add("bloom"), 1800);

    const items = Array.from(document.querySelectorAll(".j-item"));
    const itemIo = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          const list = en.target.closest(".j-list");
          list?.querySelectorAll(".j-item").forEach((x) => x.classList.remove("is-active"));
          en.target.classList.add("is-active");
        }
      },
      { threshold: 0.55, rootMargin: "-15% 0px -25% 0px" },
    );
    items.forEach((el) => itemIo.observe(el));

    const fine = window.matchMedia?.("(hover:hover) and (pointer:fine)").matches;
    const folderIo = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          if (!fine && !reduced()) {
            en.target.classList.add("peek");
            window.setTimeout(() => en.target.classList.remove("peek"), 1100);
          }
          folderIo.unobserve(en.target);
        }
      },
      { threshold: 0.45 },
    );
    document.querySelectorAll(".folder").forEach((el) => folderIo.observe(el));

    return () => {
      io.disconnect();
      itemIo.disconnect();
      folderIo.disconnect();
      gridIo?.disconnect();
      window.clearTimeout(after);
      window.clearTimeout(bloom);
    };
  }, []);

  const openTab = useCallback((key: TabKey) => {
    setTab(key);
    const target = document.getElementById("detail");
    target?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
  }, []);

  return (
    <>
      <div id="progress" aria-hidden="true"></div>
      <Nav />
      <main>
        <FilmHero />
        <About />
        <Journey />
        <Skill />
        <Work onOpen={openTab} />
        <Transition />
        <Detail tab={tab} onTab={(k) => setTab(k)} onOpen={setOpenProject} />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <Modal
        project={openProject === null ? null : PROJECTS[openProject] ?? null}
        onClose={() => setOpenProject(null)}
      />
      <span className="sr-only" aria-live="polite">
        {TAB_META[tab].title}
      </span>
    </>
  );
}
