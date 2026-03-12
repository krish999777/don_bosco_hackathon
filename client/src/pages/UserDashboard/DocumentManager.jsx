import React, { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import AuthContext from '../../context/AuthContext';
import { UploadCloud, FileText, CheckCircle, Trash2, XCircle } from 'lucide-react';

const DocumentManager = () => {
  const { api } = useContext(AuthContext);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Upload State
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [type, setType] = useState('Education');
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const fetchDocuments = async () => {
    try {
      const { data } = await api.get('/documents');
      setDocuments(data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
    // eslint-disable-next-line
  }, []);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append('document', file);
    formData.append('title', title);
    formData.append('type', type);

    try {
      setUploading(true);
      setError('');
      await api.post('/documents', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      setFile(null);
      setTitle('');
      setType('Education');
      fetchDocuments();
    } catch (err) {
      setError(err.response?.data?.message || 'Error uploading file');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this document?')) {
      try {
        await api.delete(`/documents/${id}`);
        setDocuments(documents.filter((doc) => doc._id !== id));
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-200">
        <h3 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
          <UploadCloud className="text-primary" />
          Upload New Document
        </h3>
        
        {error && <div className="mt-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">{error}</div>}
        
        <form onSubmit={handleUpload} className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-slate-700 mb-1">Document Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="e.g. B.Sc Degree"
            />
          </div>
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="Education">Education</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Identity">Identity</option>
              <option value="Finance">Finance</option>
            </select>
          </div>
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-slate-700 mb-1">File (PDF/Image)</label>
            <input
              type="file"
              required
              onChange={handleFileChange}
              className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>
          <div className="md:col-span-1">
            <button
              type="submit"
              disabled={uploading || !file}
              className="w-full py-2 px-4 bg-primary hover:bg-blue-600 text-white font-medium rounded-lg disabled:opacity-70 flex items-center justify-center gap-2 transition-colors"
            >
              {uploading ? 'Uploading...' : 'Upload'}
            </button>
          </div>
        </form>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
          <FileText className="text-primary" />
          My Documents
        </h3>

        {loading ? (
          <div className="text-center text-slate-500 py-8">Loading documents...</div>
        ) : documents.length === 0 ? (
          <div className="text-center py-10 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50 text-slate-500">
            No documents uploaded yet. Start by uploading a document above.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {documents.map((doc) => (
              <div key={doc._id} className="border border-slate-200 rounded-xl p-4 hover:shadow-md transition-shadow relative group bg-white">
                <button 
                  onClick={() => handleDelete(doc._id)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Delete Document"
                >
                  <Trash2 size={18} />
                </button>
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg ${
                    doc.type === 'Education' ? 'bg-blue-100 text-blue-600' :
                    doc.type === 'Healthcare' ? 'bg-rose-100 text-rose-600' :
                    doc.type === 'Identity' ? 'bg-purple-100 text-purple-600' :
                    'bg-amber-100 text-amber-600'
                  }`}>
                    <FileText size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 line-clamp-1 pr-6">{doc.title}</h4>
                    <p className="text-sm text-slate-500">{doc.type}</p>
                    <div className="mt-2 flex items-center gap-1 text-xs font-medium">
                      {doc.verifiedStatus ? (
                        <span className="text-emerald-600 flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded-full">
                          <CheckCircle size={12} /> Verified
                        </span>
                      ) : (
                        <span className="text-slate-500 flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded-full">
                          <XCircle size={12} /> Unverified
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-400 flex justify-between">
                  <span>Added {new Date(doc.uploadedAt).toLocaleDateString()}</span>
                  <a href={`http://localhost:5001${doc.fileUrl}`} target="_blank" rel="noreferrer" className="text-primary hover:underline font-medium">
                    View File
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DocumentManager;
