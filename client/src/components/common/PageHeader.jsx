/**
 * PageHeader — Consistent section headers used across all dashboard pages
 */
export default function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        {eyebrow && (
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.25em] text-brand-teal">
            {eyebrow}
          </p>
        )}
        <h1 className="text-2xl font-bold text-brand-emerald sm:text-3xl">{title}</h1>
        {description && (
          <p className="mt-2 max-w-xl text-sm text-brand-slateMuted">{description}</p>
        )}
      </div>
      {actions && (
        <div className="flex shrink-0 items-center gap-3">
          {actions}
        </div>
      )}
    </div>
  );
}
