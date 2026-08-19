import PageHeader from '../components/common/PageHeader';
import DocumentsPlaceholder from '../components/documents/DocumentsPlaceholder';

export default function DocumentsPage() {
  return (
    <div className="animate-fade-in-up">
      <PageHeader
        eyebrow="Documents"
        title="Vehicle Document Vault"
        description="Securely store your vehicle registration, insurance, service records and other important documents."
        actions={
          <button
            type="button"
            disabled
            className="btn-primary cursor-not-allowed opacity-60"
            title="Available in Phase 2"
          >
            Upload Document
          </button>
        }
      />
      <DocumentsPlaceholder />
    </div>
  );
}
