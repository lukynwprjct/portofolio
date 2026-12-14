import { lazy, Suspense, useEffect } from "react";
import { PortfolioPage } from "@/portfolio/PortfolioPage";
import { StoneHouseScrollHero } from "@/components/ui/stone-house-scroll-hero";

/* The Stone House film is a demo from 21st.dev: invented house, invented
   place, invented copy. It is not part of the portfolio, so it lives behind
   ?film=1 until there is a film of Luky's own work to put there. */
const params =
  typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
const film = params?.has("film") ?? false;
const concept = params?.has("konsep") ?? false;

/* A design study loaded on demand, so the normal page never pays for it. */
const MindlyHero = lazy(() => import("./concept/MindlyHero"));

export default function App() {
  useEffect(() => {
    if (concept) return;
    document.title = film ? "Stone House — demo film 21st.dev" : "Luky Irfandi — Portfolio";
  }, []);

  if (concept) {
    return (
      <Suspense fallback={<div style={{ minHeight: "100svh", background: "#f3efe6" }} />}>
        <MindlyHero />
      </Suspense>
    );
  }

  return film ? <StoneHouseScrollHero /> : <PortfolioPage />;
}
