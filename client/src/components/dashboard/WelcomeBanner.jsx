/**
 * WelcomeBanner — Hero gradient card at the top of the dashboard.
 * Matches the existing dashboard.html green gradient banner exactly.
 * Phase 2: Replace "user" placeholder with real user data from MongoDB.
 */
export default function WelcomeBanner({ user }) {
  const firstName = user?.fullName?.split(' ')[0] || null;

  return (
    <section
      className="rounded-[28px] bg-gradient-to-r from-brand-emerald via-brand-teal to-teal-500 p-8 text-white shadow-premium sm:p-10"
      aria-label="Dashboard welcome banner"
    >
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/75">
        Dashboard Overview
      </p>
      <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
        {firstName ? `Welcome back, ${firstName}!` : 'Welcome Back!'}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-white/90">
        Manage your EV journey from one place — your vehicle, maintenance records, documents and trips, all in one dashboard.
      </p>

      {/* Stats row */}
      <div className="mt-8 flex flex-wrap gap-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
            <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l1 1h1m8-1h1l1-1V9a1 1 0 00-.293-.707L13 6" />
            </svg>
          </div>
          <span className="text-sm font-medium text-white/90">Vehicles tracked</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
            <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <span className="text-sm font-medium text-white/90">Maintenance logs</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
            <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064" />
            </svg>
          </div>
          <span className="text-sm font-medium text-white/90">Trips planned</span>
        </div>
      </div>
    </section>
  );
}
