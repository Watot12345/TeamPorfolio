export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">KD</span>
          <p className="footer-tagline">Krypton Dev Digital Solutions Inc.</p>
        </div>
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#team">Team</a>
          <a href="#cases">Work</a>
          <a href="#contact">Contact</a>
        </div>
        <p className="footer-copy">
          © {year} Krypton Dev Digital Solutions Inc. — All rights reserved.
        </p>
      </div>
    </footer>
  );
}
