import { useLocation } from 'react-router-dom';

/**
 * Human-readable page title map — keyed by route pathname
 */
const pageTitles = {
  '/dashboard': 'Dashboard',
  '/vehicles': 'My Vehicles',
  '/maintenance': 'Maintenance',
  '/documents': 'Documents',
  '/trip-planner': 'Trip Planner',
  '/knowledge': 'Knowledge Hub',
  '/emergency': 'Emergency Support',
};

/**
 * TopBar — Sticky header bar for the authenticated application.
 * Shows current page title, mobile hamburger menu, and user avatar.
 */
export default function TopBar({ onMenuOpen, user }) {
  const { pathname } = useLocation();
  const pageTitle = pageTitles[pathname] || 'Dashboard';

  return (
    <header className="app-topbar flex items-center justify-between px-4 sm:px-6" aria-label="Top navigation bar">
      {/* Left: Mobile menu + Page title */}
      <div className="flex items-center gap-4">
        {/* Hamburger — visible on mobile only */}
        <button
          id="topbar-menu-btn"
          type="button"
          className="btn-ghost lg:hidden"
          onClick={onMenuOpen}
          aria-label="Open navigation menu"
          aria-expanded="false"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Page title */}
        <div>
          <h2 className="text-base font-bold text-brand-slateDark sm:text-lg">{pageTitle}</h2>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* User Profile Summary */}
        <div className="flex items-center gap-2">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-semibold text-brand-slateDark leading-tight">
              {user?.fullName || 'Guest'}
            </p>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-emerald text-sm font-bold text-white shadow-sm ring-2 ring-white">
            {user?.fullName ? user.fullName.charAt(0).toUpperCase() : 'G'}
          </div>
        </div>
      </div>
    </header>
  );
}
