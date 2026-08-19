import { useState, useEffect, useRef } from 'react';
import { api } from '../services/api';

export default function KnowledgeHubPage() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  
  const fileInputRef = useRef(null);

  const fetchDocuments = async () => {
    try {
      setLoading(true);
      const res = await api.documents.getAll();
      setDocuments(res.documents || []);
    } catch (err) {
      setError('Failed to load documents.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const handleFileSelect = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      setError('Only PDF files are allowed.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB.');
      return;
    }

    try {
      setUploading(true);
      setError(null);
      
      const formData = new FormData();
      formData.append('file', file);
      
      await api.documents.upload(formData);
      await fetchDocuments();
      
      // Reset input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (err) {
      setError(err.message || 'Failed to upload document.');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this document?')) {
      try {
        await api.documents.delete(id);
        await fetchDocuments();
      } catch (err) {
        setError('Failed to delete document.');
      }
    }
  };

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-brand-slateDark sm:text-3xl">
          Knowledge Hub
        </h1>
        <p className="mt-2 text-brand-slateMuted">
          Build your personal EV knowledge library. Upload service manuals, technical guides, and EV reference PDFs —
          Phase 2 will let you <span className="font-medium text-brand-slateDark">ask questions directly</span> about your documents using AI (RAG).
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Upload Area */}
      <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center transition-colors hover:border-brand-emerald hover:bg-white">
        <input 
           type="file" 
           accept=".pdf,application/pdf" 
           className="hidden" 
           ref={fileInputRef}
           onChange={handleFileSelect}
        />
        <svg className="mx-auto h-12 w-12 text-brand-slateMuted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
        <div className="mt-4 flex flex-col sm:flex-row text-sm justify-center items-center gap-2">
          <button 
             disabled={uploading}
             onClick={() => fileInputRef.current?.click()}
             className="font-medium text-brand-emerald hover:text-brand-tealDark disabled:opacity-50"
          >
            {uploading ? 'Uploading...' : 'Click to upload a file'}
          </button>
          <span className="text-brand-slateMuted">or drag and drop</span>
        </div>
        <p className="text-xs text-brand-slateMuted mt-2">PDF up to 5MB</p>
      </div>

      {/* Documents List */}
      <div>
        <h3 className="text-lg font-semibold text-brand-slateDark mb-4">My Documents</h3>
        
        {loading && !uploading ? (
          <div className="flex h-32 items-center justify-center">
            <div className="h-6 w-6 animate-spin rounded-full border-4 border-brand-tealLight border-t-brand-emerald"></div>
          </div>
        ) : documents.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
             <p className="text-brand-slateMuted text-sm">No documents uploaded yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {documents.map(doc => (
               <div key={doc._id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-3 mb-4">
                     <div className="p-2 bg-red-50 rounded-lg text-red-500 shrink-0">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd"></path></svg>
                     </div>
                     <div className="min-w-0">
                        <p className="text-sm font-semibold text-brand-slateDark truncate" title={doc.fileName}>{doc.fileName}</p>
                        <p className="text-xs text-brand-slateMuted mt-1">{formatBytes(doc.fileSize)} • {new Date(doc.uploadDate).toLocaleDateString()}</p>
                     </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                     <a href={doc.filePath} target="_blank" rel="noreferrer" className="text-xs font-medium text-brand-slateDark hover:text-brand-emerald px-2 py-1 bg-slate-50 rounded">
                        View
                     </a>
                     <button onClick={() => handleDelete(doc._id)} className="text-xs font-medium text-red-600 hover:bg-red-50 px-2 py-1 rounded">
                        Delete
                     </button>
                  </div>
               </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
