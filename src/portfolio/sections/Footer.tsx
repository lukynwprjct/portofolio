const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <>
<footer data-light="1">
  <div className="f-inner">
    <span>© <span id="year">{YEAR}</span> Luky Irfandi — SMKN 11 Kota Malang.</span>
    <div className="f-links">
      <a href="https://luxky.sija-smkn11malang.my.id/login.php" target="_blank" rel="noopener">Login Admin</a>
      <a href="PORTOFOLIO-HRD.pdf" target="_blank" rel="noopener">Unduh CV</a>
    </div>
  </div>
</footer>
    </>
  );
}
