import { Link } from 'react-router-dom';

/**
 * VehicleOverview — Dashboard vehicle summary card.
 * Phase 2: Replace "vehicle" prop with real MongoDB vehicle data.
 *
 * Props:
 *  - vehicle: object | null — first/primary vehicle from API (null = no vehicle added)
 */
export default function VehicleOverview({ vehicle = null }) {
  const fields = [
    { label: 'Vehicle', value: vehicle?.name },
    { label: 'Battery Capacity', value: vehicle?.batteryCapacity ? `${vehicle.batteryCapacity} kWh` : undefined },
    { label: 'Registration', value: vehicle?.registration },
    { label: 'Max Range', value: vehicle?.range ? `${vehicle.range} km` : undefined },
  ];

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-premium">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">My EV Summary</p>
          <h2 className="mt-1 text-xl font-bold text-brand-emerald">Vehicle Overview</h2>
        </div>
        <span className="badge-info">Live Profile</span>
      </div>

      {vehicle ? (
        /* ── Populated state ── */
        <dl className="space-y-4">
          {fields.map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between border-b border-slate-100 pb-3 last:border-0 last:pb-0">
              <dt className="text-sm font-medium text-brand-slateDark">{label}</dt>
              <dd className="text-sm text-brand-slateMuted">{value || '—'}</dd>
            </div>
          ))}
        </dl>
      ) : (
        /* ── Empty state ── */
        <div className="flex flex-col items-center py-8 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-slateBg text-brand-slateMuted">
            <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l1 1h1m8-1h1l1-1V9a1 1 0 00-.293-.707L13 6m0 0l-1-1" />
            </svg>
          </div>
          <p className="text-sm font-semibold text-brand-slateDark">No vehicle added yet</p>
          <p className="mt-1 text-xs text-brand-slateMuted">Add your first EV to see it here</p>
          <Link to="/vehicles" className="btn-primary mt-5 text-xs">
            Add Vehicle
          </Link>
        </div>
      )}
    </div>
  );
}
