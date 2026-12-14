import { useEffect } from "react";
import { PortfolioPage } from "@/portfolio/PortfolioPage";
import { StoneHouseScrollHero } from "@/components/ui/stone-house-scroll-hero";

/* The Stone House film is a demo from 21st.dev: invented house, invented
   place, invented copy. It is not part of the portfolio, so it lives behind
   ?film=1 until there is a film of Luky's own work to put there. */
const film = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("film");

export default function App() {
  useEffect(() => {
    document.title = film ? "Stone House — demo film 21st.dev" : "Luky Irfandi — Portfolio";
  }, []);

  return film ? <StoneHouseScrollHero /> : <PortfolioPage />;
}
