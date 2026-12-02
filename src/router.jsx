// ============================================
// 01. IMPORTS
// ============================================
import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import LandingPage from './pages/LandingPage';
import BrowsePage from './pages/BrowsePage';
import TripDetailPage from './pages/TripDetailPage';
import GroupRequestPage from './pages/GroupRequestPage';
import ProposalComparisonPage from './pages/ProposalComparisonPage';
import PaymentTrackerPage from './pages/PaymentTrackerPage';
import AgencyDashboardPage from './pages/AgencyDashboardPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import NotFoundPage from './pages/NotFoundPage';

// ============================================
// 02. BASENAME
// Kept in sync with `base` in vite.config.js. React Router expects the
// basename WITHOUT a trailing slash — with one, visiting "/safaro"
// (no slash) matched no route at all.
// ============================================
const basename = import.meta.env.BASE_URL.replace(/\/+$/, '') || '/';

// ============================================
// 03. ROUTE TREE
// ============================================
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <NotFoundPage standalone />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: 'browse', element: <BrowsePage /> },
      { path: 'trip/:tripId', element: <TripDetailPage /> },
      { path: 'group-request', element: <GroupRequestPage /> },
      { path: 'proposals/:requestId', element: <ProposalComparisonPage /> },
      { path: 'payment-tracker/:requestId', element: <PaymentTrackerPage /> },
      { path: 'agency-dashboard', element: <AgencyDashboardPage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'signup', element: <SignupPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
], {
  basename,
});

export default router;
