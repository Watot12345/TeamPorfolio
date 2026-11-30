import { Mail, ExternalLink } from 'lucide-react';
import { GitHubIcon } from '../ui/BrandIcons';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <img
            src="/logo.webp"
            alt="Krypton Dev logo"
            className="footer-logo-img"
            width={44}
            height={44}
            loading="lazy"
          />
          <p className="footer-tagline">Krypton Dev Digital Solutions Inc.</p>
          <a href="mailto:joshuaarncel@gmail.com" className="footer-email">
            <Mail size={14} aria-hidden="true" />
            joshuaarncel@gmail.com
          </a>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#team">Team</a>
          <a href="#work">Work</a>
          <a href="#contributions">Activity</a>
          <a href="#tech">Stack</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="footer-socials">
          <a
            href="https://github.com/Watot12345"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
          >
            <GitHubIcon size={15} />
            GitHub
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=61593412577165"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
          >
            <ExternalLink size={15} aria-hidden="true" />
            Krypton Dev FB
          </a>
        </div>

        <p className="footer-copy">
          © {year} Krypton Dev Digital Solutions Inc. — Manila, Philippines.
        </p>
      </div>
    </footer>
  );
}
