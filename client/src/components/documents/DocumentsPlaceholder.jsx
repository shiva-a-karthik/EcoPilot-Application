import EmptyState from '../common/EmptyState';

/**
 * DocumentsPlaceholder — UI structure for the Documents module.
 *
 * This module will implement Lab 7 functionality:
 * Node.js File System → vehicle_documents.txt
 *
 * Phase 2: Connect to Express /api/documents endpoint.
 */
export default function DocumentsPlaceholder() {
  return (
    <div className="space-y-6">
      {/* Phase 2 info banner */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex gap-3">
          <div className="mt-0.5 shrink-0 text-brand-teal">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-brand-slateDark">Vehicle Document Vault</p>
            <p className="mt-0.5 text-sm text-brand-slateMuted">
              Document upload and management will be implemented in Phase 2.
            </p>
          </div>
        </div>
      </div>

      {/* Upload area UI structure */}
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-slateBg text-brand-slateMuted">
          <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
        </div>
        <h3 className="text-base font-bold text-brand-slateDark">Upload Vehicle Document</h3>
        <p className="mt-1 text-sm text-brand-slateMuted">
          Drag and drop or click to upload. PDF, JPG, PNG supported.
        </p>
        <button
          type="button"
          disabled
          className="btn-primary mt-4 cursor-not-allowed opacity-60"
          title="Available in Phase 2"
        >
          Choose File
        </button>
        <p className="mt-2 text-xs text-brand-slateMuted">Upload functionality available in Phase 2</p>
      </div>

      {/* Document categories preview */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="mb-4 text-base font-bold text-brand-emerald">Document Types</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { name: 'Registration Certificate', ext: 'PDF' },
            { name: 'Insurance Policy', ext: 'PDF' },
            { name: 'Service Records', ext: 'PDF / JPG' },
            { name: 'Warranty Documents', ext: 'PDF' },
            { name: 'Charging Receipts', ext: 'PDF / PNG' },
            { name: 'Purchase Invoice', ext: 'PDF' },
          ].map(({ name, ext }) => (
            <div key={name} className="flex items-center justify-between rounded-xl border border-slate-100 bg-brand-slateBg px-4 py-3">
              <div className="flex items-center gap-2">
                <svg className="h-4 w-4 text-brand-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span className="text-sm text-brand-slateDark">{name}</span>
              </div>
              <span className="text-xs text-brand-slateMuted">{ext}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Empty state */}
      <EmptyState
        icon={
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        }
        title="No documents uploaded"
        description="Your vehicle documents will appear here after upload. Node.js File System integration coming in Phase 2."
      />
    </div>
  );
}
