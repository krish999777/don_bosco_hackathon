import React, { useState, useContext, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import Navbar from '../../components/Navbar';
import { FileSearch, Clock, CheckCircle, XCircle, ChevronRight, FileText } from 'lucide-react';

const EmployerDashboard = () => {
  const { user, api } = useContext(AuthContext);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State for viewing documents
  const [viewingRequest, setViewingRequest] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [docLoading, setDocLoading] = useState(false);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const { data } = await api.get('/employers/requests');
        setRequests(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRequests();
    // eslint-disable-next-line
  }, []);

  const viewDocuments = async (request) => {
    setViewingRequest(request);
    setDocLoading(true);
    try {
      const { data } = await api.get(`/employers/documents/${request._id}`);
      setDocuments(data);
    } catch (err) {
      console.error(err);
    } finally {
      setDocLoading(false);
    }
  };

  if (!user) return null;

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Employer Overview</h1>
            <p className="mt-2 text-slate-600">
              Welcome back, {user.name} from {user.companyName}.
            </p>
          </div>
          <Link
            to="/employer/search"
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium rounded-lg shadow transition-colors flex items-center gap-2"
          >
            <FileSearch size={18} />
            Find Candidates
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-200 flex justify-between items-center">
            <h3 className="text-xl font-semibold text-slate-800">Recent Verification Requests</h3>
            <span className="text-sm text-slate-500 font-medium">{requests.length} Total</span>
          </div>
          <div className="p-0">
            {loading ? (
              <div className="p-8 text-center text-slate-500">Loading requests...</div>
            ) : requests.length === 0 ? (
              <div className="p-16 text-center text-slate-500 flex flex-col items-center">
                <FileSearch size={48} className="text-slate-300 mb-4" />
                <p>No requests sent yet.</p>
                <Link to="/employer/search" className="mt-4 text-emerald-500 font-medium hover:underline">
                  Search for candidates to get started
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-600 text-sm border-b border-slate-200">
                      <th className="p-4 font-medium">Candidate</th>
                      <th className="p-4 font-medium">Requested Docs</th>
                      <th className="p-4 font-medium">Date Sent</th>
                      <th className="p-4 font-medium">Status</th>
                      <th className="p-4 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {requests.map(req => (
                      <tr key={req._id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                        <td className="p-4">
                          <p className="font-semibold text-slate-800">{req.userId?.name || 'Unknown'}</p>
                          <p className="text-xs text-slate-500">{req.userId?.email || 'N/A'}</p>
                        </td>
                        <td className="p-4">
                          <div className="flex flex-wrap gap-1">
                            {req.requestedDocuments.map(doc => (
                              <span key={doc._id} className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded">
                                {doc.documentType}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="p-4 text-sm text-slate-500">
                          {new Date(req.createdAt).toLocaleDateString()}
                        </td>
                        <td className="p-4">
                          {req.status === 'PENDING' && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-600 border border-amber-200">
                              <Clock size={12} /> Pending
                            </span>
                          )}
                          {req.status === 'APPROVED' && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-600 border border-emerald-200">
                              <CheckCircle size={12} /> Approved
                            </span>
                          )}
                          {req.status === 'REJECTED' && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-rose-50 text-rose-600 border border-rose-200">
                              <XCircle size={12} /> Rejected
                            </span>
                          )}
                        </td>
                        <td className="p-4">
                          {req.status === 'APPROVED' ? (
                            <button
                              onClick={() => viewDocuments(req)}
                              className="text-emerald-600 hover:text-emerald-700 font-medium text-sm flex items-center gap-1"
                            >
                              View Docs <ChevronRight size={16} />
                            </button>
                          ) : (
                            <span className="text-slate-400 text-sm cursor-not-allowed">
                              Waiting...
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* View Documents Modal */}
        {viewingRequest && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl w-full max-w-3xl shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
              <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">
                    Verified Documents
                  </h3>
                  <p className="text-sm text-slate-500">Candidate: {viewingRequest.userId.name}</p>
                </div>
                <button 
                  onClick={() => setViewingRequest(null)} 
                  className="px-3 py-1 bg-slate-200 hover:bg-slate-300 rounded text-sm font-medium transition-colors"
                >
                  Close
                </button>
              </div>
              
              <div className="p-6 overflow-y-auto bg-slate-50 flex-1">
                {docLoading ? (
                  <div className="text-center py-12 text-slate-500">Decrypting & Fetching Documents...</div>
                ) : documents.length === 0 ? (
                  <div className="text-center py-12 text-slate-500">
                    No matching authorized documents found.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {documents.map((doc, idx) => (
                      <div key={idx} className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm flex items-start gap-4">
                        <div className="bg-blue-50 p-3 rounded-lg text-blue-500">
                          <FileText size={32} />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-slate-800 line-clamp-1">{doc.title}</h4>
                          <p className="text-sm text-slate-500">{doc.type}</p>
                          <div className="mt-2 flex items-center gap-1 text-xs">
                            <span className="text-emerald-600 flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded-full font-medium">
                              <CheckCircle size={12} /> System Verified
                            </span>
                          </div>
                          <a 
                            href={`http://localhost:5001${doc.fileUrl}`} 
                            target="_blank" 
                            rel="noreferrer"
                            className="mt-3 inline-block text-sm font-medium text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg transition-colors border border-emerald-100"
                          >
                            Open Document
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default EmployerDashboard;
