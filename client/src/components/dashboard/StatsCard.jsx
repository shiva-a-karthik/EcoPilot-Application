/**
 * StatsCard — Reusable metric card for the dashboard overview row.
 * Phase 2: Replace value/unit props with real MongoDB-fetched data.
 *
 * Props:
 *  - label: string     — card label (e.g. "Trips Planned")
 *  - value: string     — displayed value (e.g. "0" or "—")
 *  - unit: string?     — optional unit suffix
 *  - icon: ReactNode   — icon element
 *  - accent: string?   — tailwind color class for icon bg, default teal
 *  - loading: boolean? — show skeleton if true
 */
export default function StatsCard({ label, value, unit, icon, accent = 'teal', loading = false }) {
  const accentMap = {
    teal: 'bg-brand-tealLight text-brand-teal',
    amber: 'bg-amber-50 text-amber-600',
    green: 'bg-green-50 text-green-600',
    red: 'bg-red-50 text-red-600',
    slate: 'bg-slate-100 text-brand-slateMuted',
  };

  const accentClass = accentMap[accent] || accentMap.teal;

  return (
    <div className="stat-card">
      {/* Icon */}
      <div className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl ${accentClass}`}>
        {icon}
      </div>

      {/* Value */}
      {loading ? (
        <div className="mb-2 h-8 w-16 skeleton" />
      ) : (
        <p className="text-2xl font-bold text-brand-slateDark">
          {value}
          {unit && <span className="ml-1 text-sm font-normal text-brand-slateMuted">{unit}</span>}
        </p>
      )}

      {/* Label */}
      <p className="text-sm font-medium text-brand-slateMuted">{label}</p>
    </div>
  );
}
