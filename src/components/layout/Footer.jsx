// ============================================
// 01. IMPORTS
// ============================================
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { MailIcon, ArrowUpRightIcon } from '../icons';
import './Footer.css';

// ============================================
// 02. LINK COLUMNS
// ============================================
const COLUMNS = [
  {
    title: 'Travellers',
    links: [
      { label: 'Explore packages', to: '/browse' },
      { label: 'Request a custom trip', to: '/group-request' },
      { label: 'Log in', to: '/login' },
    ],
  },
  {
    title: 'Agencies',
    links: [
      { label: 'List your agency', to: '/signup' },
      { label: 'Agency dashboard', to: '/agency-dashboard' },
    ],
  },
];

// ============================================
// 03. COMPONENT
// ============================================
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo size={36} />
            <p className="footer__tagline">
              India&apos;s travel marketplace. Tell us the trip — verified agencies compete to plan it.
            </p>
            <a href="mailto:hello@safaro.in" className="footer__mail">
              <MailIcon size={15} />
              hello@safaro.in
              <ArrowUpRightIcon size={14} />
            </a>
          </div>

          <div className="footer__cols">
            {COLUMNS.map((col) => (
              <div key={col.title} className="footer__col">
                <h4 className="footer__col-title">{col.title}</h4>
                {col.links.map((link) => (
                  <Link key={link.to + link.label} to={link.to} className="footer__link">
                    {link.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Giant wordmark — poster style */}
        <div className="footer__wordmark" aria-hidden="true">
          Safaro<span>.</span>
        </div>

        <div className="footer__bottom">
          <span>© 2026 Safaro · All rights reserved</span>
          <span>From Ladakh to Andaman — made in India</span>
        </div>
      </div>
    </footer>
  );
}
