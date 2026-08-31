import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SketchBox } from '../ui/SketchBox';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#tech', label: 'Tech' },
  { href: '#team', label: 'Team' },
  { href: '#cases', label: 'Work' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner container">
        {/* Logo */}
        <SketchBox variant="logo" seed={42} className="logo-box">
          <span className="logo-text">KD</span>
        </SketchBox>

        {/* Desktop nav */}
        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a href="#contact" className="header-cta sketch-btn-inline">
          Hire Us
        </a>

        {/* Mobile burger */}
        <button
          className="burger-btn"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="mobile-nav" role="dialog" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-nav-link"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" className="mobile-nav-link mobile-cta" onClick={() => setOpen(false)}>
            Hire Us →
          </a>
        </div>
      )}
    </header>
  );
}
