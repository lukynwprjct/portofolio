import { PROJECTS } from "../data";

export function Transition() {
  return (
    <>
<div className="zoom-stage" id="zoomStage" aria-hidden="true">
  <div className="zoom-sticky">
    <div className="zoom-glow" id="zoomGlow"></div>
    <div className="zoom-word" id="zoomWord">PORTOFOLIO</div>
    <div className="zoom-caption" id="zoomCaption">{PROJECTS.length} Proyek &middot; Scroll untuk lanjut</div>
    <div className="zoom-veil" id="zoomVeil"></div>
  </div>
</div>
    </>
  );
}
