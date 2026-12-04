// ============================================
// 01. IMPORTS
// ============================================
import { Link } from 'react-router-dom';
import Logo, { LetterA } from './Logo';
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

const WORDMARK = ['S', 'A', 'F', 'A', 'R', 'O'];

// ============================================
// 03. COMPONENT
// ============================================
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo size={56} tagline />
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

        {/* Giant wordmark in the logo's lettering — letters ripple on hover */}
        <div className="footer__wordmark" aria-hidden="true">
          {WORDMARK.map((letter, i) => (
            <span key={i} style={{ '--i': i }} className={letter === 'O' ? 'is-o' : undefined}>
              {letter === 'A' ? <LetterA className="footer__a" /> : letter}
            </span>
          ))}
        </div>

        <div className="footer__bottom">
          <span>© 2026 Safaro · All rights reserved</span>
          <span>Journeys. Connected. Limitless.</span>
        </div>
      </div>
    </footer>
  );
}
