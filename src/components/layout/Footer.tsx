import {
  MapPin,
  Sprout,
  ArrowUp
} from 'lucide-react';

import './Footer.css';

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Produce', href: '#produce' },
  { label: 'Our Farming', href: '#farming' }
];

export default function Footer() {

  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">

      <div className="footer-container">

        <div className="footer-grid">

          {/* Farm branding */}
          <div className="footer-about">

            <a
              href="#home"
              className="footer-brand"
              aria-label="Newgreen Farm home"
            >

              <div className="footer-logo">

                <img
                  src="/logo/newgreen-farm-logo.jpg"
                  alt="Newgreen Farm logo"
                  width={64}
                  height={64}
                  loading="lazy"
                />

              </div>

              <div className="footer-brand-text">

                <span className="footer-brand-name">
                  NEWGREEN FARM
                </span>

                <span className="footer-brand-location">
                  ELEMENTAITA · KENYA
                </span>

              </div>

            </a>

            <p className="footer-tagline">
              Rooted in the land. Growing for the future.
            </p>

            <p className="footer-description">
              Newgreen Farm is an agricultural enterprise
              based in Elementaita, Nakuru County, Kenya,
              dedicated to the cultivation and production
              of quality farm produce.
            </p>

          </div>

          {/* Quick navigation */}
          <div className="footer-navigation">

            <h3 className="footer-heading">
              Quick Links
            </h3>

            <nav aria-label="Footer navigation">

              <ul className="footer-links">

                {footerLinks.map(link => (

                  <li key={link.href}>

                    <a href={link.href}>
                      {link.label}
                    </a>

                  </li>

                ))}

              </ul>

            </nav>

          </div>

          {/* Farm information */}
          <div className="footer-information">

            <h3 className="footer-heading">
              Our Location
            </h3>

            <div className="footer-info-item">

              <MapPin
                size={22}
                aria-hidden="true"
              />

              <address>
                Newgreen Farm<br />
                Elementaita<br />
                Nakuru County, Kenya
              </address>

            </div>

            <div className="footer-info-item">

              <Sprout
                size={22}
                aria-hidden="true"
              />

              <span>
                From seed to market
              </span>

            </div>

          </div>

        </div>

        {/* Copyright */}
        <div className="footer-bottom">

          <p className="footer-copyright">
            © {currentYear} Newgreen Farm.
            All rights reserved.
          </p>

          <a
            href="#home"
            className="footer-back-to-top"
            aria-label="Back to top"
          >

            <span>Back to top</span>

            <ArrowUp
              size={18}
              aria-hidden="true"
            />

          </a>

        </div>

      </div>

    </footer>
  );
}