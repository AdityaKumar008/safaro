// ============================================
// 01. IMPORTS
// ============================================
import { Link } from 'react-router-dom';
import { CompassIcon, MailIcon } from '../icons';
import './Footer.css';

// ============================================
// 02. COMPONENT
// ============================================
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="footer__logo">
            <CompassIcon size={22} strokeWidth={2} />
            <span>Safaro</span>
          </div>
          <p className="footer__tagline">
            Plan group trips together. Split costs fairly. Travel without the chase.
          </p>
        </div>

        <div className="footer__cols">
          <div className="footer__col">
            <h4>For Travellers</h4>
            <Link to="/browse">Browse Packages</Link>
            <Link to="/group-request">Plan a Group Trip</Link>
            <Link to="/login">Log In</Link>
          </div>
          <div className="footer__col">
            <h4>For Agencies</h4>
            <Link to="/signup">List Your Trips</Link>
            <Link to="/agency-dashboard">Agency Dashboard</Link>
          </div>
          <div className="footer__col">
            <h4>Contact</h4>
            <a href="mailto:hello@safaro.in" className="footer__contact-link">
              <MailIcon size={15} />
              hello@safaro.in
            </a>
          </div>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© 2026 Safaro. All rights reserved.</span>
        <span>Made for group travellers, by group travellers.</span>
      </div>
    </footer>
  );
}