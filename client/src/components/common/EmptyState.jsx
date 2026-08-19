/**
 * EmptyState — Reusable empty/zero-data state component
 * Used throughout dashboard modules when no data is present.
 */
export default function EmptyState({ icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-100 bg-white px-8 py-16 text-center shadow-sm">
      {/* Icon */}
      {icon && (
        <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-slateBg text-brand-slateMuted">
          {icon}
        </div>
      )}

      {/* Title */}
      <h3 className="text-lg font-bold text-brand-slateDark">{title}</h3>

      {/* Description */}
      {description && (
        <p className="mt-2 max-w-sm text-sm text-brand-slateMuted">{description}</p>
      )}

      {/* Optional CTA */}
      {action && (
        <div className="mt-6">
          {action}
        </div>
      )}
    </div>
  );
}
