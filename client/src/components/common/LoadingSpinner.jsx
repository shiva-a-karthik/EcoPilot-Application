/**
 * LoadingSpinner — Reusable loading state indicator
 */
export default function LoadingSpinner({ size = 'md', label = 'Loading...' }) {
  const sizes = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-2',
    lg: 'h-12 w-12 border-[3px]',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-8" role="status" aria-label={label}>
      <div
        className={`${sizes[size]} animate-spin rounded-full border-slate-200 border-t-brand-teal`}
      />
      {label && (
        <p className="text-sm text-brand-slateMuted">{label}</p>
      )}
    </div>
  );
}

/**
 * PageLoadingSpinner — Full-page centered loader
 */
export function PageLoadingSpinner() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <LoadingSpinner size="lg" label="Loading..." />
    </div>
  );
}
