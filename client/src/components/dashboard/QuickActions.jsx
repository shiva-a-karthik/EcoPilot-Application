import { Link } from 'react-router-dom';

/**
 * QuickActions — Dashboard grid of shortcut cards linking to each module.
 * Matches the existing dashboard.html "Quick Action" cards.
 */
const actions = [
  {
    to: '/trip-planner',
    label: 'Trip Planner',
    description: 'Plan your next EV journey and check range feasibility.',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    accent: 'from-teal-500 to-emerald-600',
  },
  {
    to: '/maintenance',
    label: 'Maintenance',
    description: 'Log service records and track upcoming maintenance tasks.',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    accent: 'from-amber-400 to-orange-500',
  },
  {
    to: '/knowledge',
    label: 'Knowledge Hub',
    description: 'Browse EV guides, tips and upload reference documents.',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    accent: 'from-violet-500 to-indigo-600',
  },
  {
    to: '/emergency',
    label: 'Emergency Support',
    description: 'Find nearby EV support centres and emergency contacts.',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    accent: 'from-red-500 to-rose-600',
  },
];

export default function QuickActions() {
  return (
    <div>
      <h2 className="mb-4 text-lg font-bold text-brand-emerald">Quick Actions</h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {actions.map((action) => (
          <Link
            key={action.to}
            to={action.to}
            id={`quick-action-${action.label.toLowerCase().replace(/\s+/g, '-')}`}
            className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            aria-label={`Go to ${action.label}`}
          >
            {/* Icon with gradient bubble */}
            <div className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${action.accent} text-white shadow-sm`}>
              {action.icon}
            </div>

            {/* Label */}
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">Quick Action</p>
            <h3 className="mt-1 text-base font-bold text-brand-emerald group-hover:text-brand-teal transition-colors">
              {action.label}
            </h3>
            <p className="mt-1.5 text-xs text-brand-slateMuted">{action.description}</p>

            {/* Arrow */}
            <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-brand-teal opacity-0 transition-opacity group-hover:opacity-100">
              Open
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
