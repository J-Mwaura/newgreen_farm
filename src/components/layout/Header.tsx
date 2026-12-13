import { useState } from 'react';
import { Menu, X } from 'lucide-react';

import './Header.css';

const navigationLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Produce', href: '#produce' },
  { label: 'Our Farming', href: '#farming' }
];

export default function Header() {

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">

      <div className="header-container">

        {/* Farm branding */}
        <a
          href="#home"
          className="farm-brand"
          onClick={closeMenu}
          aria-label="Newgreen Farm home"
        >

          <div className="brand-logo">
  <img
    src="/logo/newgreen-farm-logo.jpg"
    alt="Newgreen Farm logo"
    width={56}
    height={56}
  />
</div>

          <div className="brand-text">

            <span className="brand-name">
              NEWGREEN FARM
            </span>

            <span className="brand-location">
              ELEMENTAITA · KENYA
            </span>

          </div>

        </a>

        {/* Desktop navigation */}
        <nav
          className="desktop-navigation"
          aria-label="Main navigation"
        >

          {navigationLinks.map(link => (

            <a
              key={link.href}
              href={link.href}
            >
              {link.label}
            </a>

          ))}

        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="mobile-menu-button"
          onClick={() =>
            setMenuOpen(previous => !previous)
          }
          aria-label={
            menuOpen ? 'Close menu' : 'Open menu'
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >

          {menuOpen ? (
            <X size={28} />
          ) : (
            <Menu size={28} />
          )}

        </button>

      </div>

      {/* Mobile navigation */}
      <nav
        id="mobile-navigation"
        className="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
      >

        {navigationLinks.map(link => (

          <a
            key={link.href}
            href={link.href}
            onClick={closeMenu}
          >
            {link.label}
          </a>

        ))}

      </nav>

    </header>
  );
}