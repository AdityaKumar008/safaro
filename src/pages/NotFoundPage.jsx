// ============================================
// 01. IMPORTS
// ============================================
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Logo from '../components/layout/Logo';
import { ArrowLeftIcon, GavelIcon } from '../components/icons';
import './NotFoundPage.css';

// ============================================
// 02. COMPONENT
// Used for unknown URLs, unknown trip ids, and (standalone) as the
// router's error screen — previously React Router's raw error page showed.
// ============================================
export default function NotFoundPage({
  standalone = false,
  title = 'This route doesn’t exist.',
  message = 'The page you’re looking for has left the station — or never had a ticket.',
  ctaLabel = 'Back to home',
  ctaTo = '/',
}) {
  return (
    <div className={`nf ${standalone ? 'nf--standalone' : ''}`}>
      {standalone && (
        <Link to="/" className="nf__logo" aria-label="Safaro home">
          <Logo size={34} />
        </Link>
      )}
      <div className="nf__ticket" data-reveal="zoom">
        <span className="nf__code mono">Error · 404</span>
        <span className="nf__big" aria-hidden="true">4<em>0</em>4</span>
        <h1>{title}</h1>
        <p>{message}</p>
        <div className="nf__actions">
          <Button as={Link} to={ctaTo} variant="primary" icon={<ArrowLeftIcon size={16} />}>
            {ctaLabel}
          </Button>
          <Button as={Link} to="/group-request" variant="outline" icon={<GavelIcon size={16} />}>
            Request a custom trip
          </Button>
        </div>
      </div>
    </div>
  );
}
