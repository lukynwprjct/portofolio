export function Nav() {
  return (
    <>
<div className="nav-wrap">
  <nav className="nav" id="mainNav" aria-label="Navigasi utama">
    <div className="nav-mascot" id="navMascot" aria-hidden="true"><span></span><span></span></div>
    <div className="nav-links" id="navLinks">
      <a href="#home" className="active">Home</a>
      <a href="#about">About</a>
      <a href="#work">Portfolio</a>
      <a href="#contact">Contact</a>
    </div>
  </nav>
  <a className="nav-admin-mob" href="https://luxky.sija-smkn11malang.my.id/login.php" target="_blank" rel="noopener" title="Login Admin" aria-label="Login Admin">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="11" width="18" height="10" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
  </a>
</div>
    </>
  );
}
