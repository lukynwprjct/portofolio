import esports from "../assets/portfolio/esports.jpg";
import kopiLoyo from "../assets/portfolio/kopi-loyo.jpg";
import portraitCard from "../assets/portfolio/portrait-card.jpg";
import print3d from "../assets/portfolio/print3d.jpg";
import radio from "../assets/portfolio/radio.jpg";
import smartfarm from "../assets/portfolio/smartfarm.jpg";
import umkm from "../assets/portfolio/umkm.jpg";
import lithophane from "../assets/portfolio/lithophane.png";

/** The photographs of the work, imported so the bundler owns their URLs:
    they keep working from a subfolder and under any base path. */
export const IMG = {
  esports,
  kopiLoyo,
  portraitCard,
  print3d,
  radio,
  smartfarm,
  umkm,
  lithophane,
} as const;

/* Potret cutout untuk konsep ?konsep=1. Taruh `portrait-cutout.png` (atau
   .webp) tanpa latar di folder ini — Vite akan memungutnya sendiri, tanpa
   perlu ubah kode. Selama file itu belum ada, hero memakai foto biasa. */
const cutouts = import.meta.glob("../assets/portfolio/portrait-cutout.{png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

export const PORTRAIT_CUTOUT: string | null = Object.values(cutouts)[0] ?? null;
