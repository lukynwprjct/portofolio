import { IMG } from "../assets";
export function Gallery() {
  return (
    <>
<section id="gallery" className="band-light" data-light="1">
  <div className="container">
    <div className="sec-title reveal">
      <h2>Project Snapshots</h2>
      <p>Dokumentasi visual proyek nyata yang sudah dikerjakan.</p>
    </div>
    <div className="polaroid-grid" id="polaroidGrid">
      <figure className="polaroid">
        <div className="polaroid-img"><img src={IMG.esports} alt="Tim Esports Free Fire" loading="lazy" /></div>
        <figcaption className="polaroid-cap">Esports Free Fire</figcaption>
      </figure>
      <figure className="polaroid">
        <div className="polaroid-img"><img src={IMG.kopiLoyo} alt="Usaha KOPI LOYO" loading="lazy" /></div>
        <figcaption className="polaroid-cap">KOPI LOYO</figcaption>
      </figure>
      <figure className="polaroid">
        <div className="polaroid-img"><img src={IMG.umkm} alt="Website UMKM" loading="lazy" /></div>
        <figcaption className="polaroid-cap">Website UMKM</figcaption>
      </figure>
      <figure className="polaroid">
        <div className="polaroid-img"><img src={IMG.print3d} alt="3D Printing &amp; Desain Kustom" loading="lazy" /></div>
        <figcaption className="polaroid-cap">3D Printing Kustom</figcaption>
      </figure>
      <figure className="polaroid">
        <div className="polaroid-img"><img src={IMG.radio} alt="Radio Vintage &amp; Speaker Bluetooth" loading="lazy" /></div>
        <figcaption className="polaroid-cap">Radio Vintage</figcaption>
      </figure>
      <figure className="polaroid">
        <div className="polaroid-img"><img src={IMG.smartfarm} alt="Smart Farming ESP32" loading="lazy" /></div>
        <figcaption className="polaroid-cap">Smart Farming ESP32</figcaption>
      </figure>
      <figure className="polaroid">
        <div className="polaroid-img"><img src={IMG.lithophane} alt="Lithophane 3D Preview" loading="lazy" /></div>
        <figcaption className="polaroid-cap">Lithophane 3D</figcaption>
      </figure>
    </div>
  </div>
</section>
    </>
  );
}
