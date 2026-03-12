import React, { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import AuthContext from '../../context/AuthContext';
import Navbar from '../../components/Navbar';
import { ShieldCheck, Clock, CheckCircle, XCircle } from 'lucide-react';

const RequestsPanel = () => {
  const { user, api } = useContext(AuthContext);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Selection State for Approval Modal
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [selectedDocsToShare, setSelectedDocsToShare] = useState([]);
  const [processing, setProcessing] = useState(false);

  const fetchRequests = async () => {
    try {
      const { data } = await api.get('/users/requests');
      setRequests(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
    // eslint-disable-next-line
  }, []);

  const openApproveModal = (req) => {
    setSelectedRequest(req);
    // Auto-select compulsory documents that the user has
    const preSelected = req.requestedDocuments
      .filter(d => d.isCompulsory)
      .map(d => d.documentType);
    setSelectedDocsToShare(preSelected);
  };

  const handleStatusUpdate = async (status) => {
    if (!selectedRequest) return;
    
    setProcessing(true);
    try {
      await api.put(`/users/requests/${selectedRequest._id}`, {
        status,
        approvedDocuments: status === 'APPROVED' ? selectedDocsToShare : [],
      });
      
      setSelectedRequest(null);
      fetchRequests(); // Refresh the list
    } catch (err) {
      console.error(err);
      alert('Failed to process request');
    } finally {
      setProcessing(false);
    }
  };

  const toggleDocShare = (type) => {
    if (selectedDocsToShare.includes(type)) {
      setSelectedDocsToShare(selectedDocsToShare.filter(d => d !== type));
    } else {
      setSelectedDocsToShare([...selectedDocsToShare, type]);
    }
  };

  if (!user) return null;

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
              <ShieldCheck className="text-primary hidden sm:block" size={32} />
              Consent Center
            </h1>
            <p className="mt-2 text-slate-600">
              Manage data sharing requests from employers and institutions.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          {loading ? (
            <div className="p-12 text-center text-slate-500">Loading requests...</div>
          ) : requests.length === 0 ? (
            <div className="p-16 text-center text-slate-500 border-2 border-dashed border-slate-100 rounded-xl m-6 bg-slate-50">
              <ShieldCheck size={48} className="text-slate-300 mb-4 mx-auto" />
              <p>You have no pending consent requests.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {requests.map((req) => (
                <div key={req._id} className="p-6 transition-colors hover:bg-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-bold text-slate-800">
                        {req.employerId?.companyName || 'Unknown Company'}
                      </h3>
                      {req.status === 'PENDING' && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-600 border border-amber-200">
                          <Clock size={12} /> Pending Response
                        </span>
                      )}
                      {req.status === 'APPROVED' && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-600 border border-emerald-200">
                          <CheckCircle size={12} /> Access Granted
                        </span>
                      )}
                      {req.status === 'REJECTED' && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-rose-50 text-rose-600 border border-rose-200">
                          <XCircle size={12} /> Access Denied
                        </span>
                      )}
                    </div>

                    <div className="text-sm text-slate-600">
                      <p className="font-medium text-slate-700 mb-1">Requested by: {req.employerId?.name || 'N/A'}</p>
                      {req.message && <p className="italic bg-slate-100 p-2 rounded border-l-4 border-slate-300">"{req.message}"</p>}
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Requested Records</p>
                      <div className="flex flex-wrap gap-2">
                        {req.requestedDocuments.map(doc => (
                          <span key={doc._id} className={`text-xs px-2.5 py-1 rounded border ${doc.isCompulsory ? 'border-primary/30 bg-blue-50 text-blue-700' : 'border-slate-200 bg-white text-slate-600'}`}>
                            {doc.documentType} {doc.isCompulsory && <span className="text-blue-400 font-bold ml-1">*</span>}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {req.status === 'PENDING' && (
                    <div className="flex gap-3 mt-4 md:mt-0 md:pl-6 md:border-l md:border-slate-200">
                      <button 
                        onClick={() => {
                          setSelectedRequest(req);
                          handleStatusUpdate('REJECTED'); // Fast reject without modal
                        }}
                        disabled={processing}
                        className="px-4 py-2 border border-rose-200 text-rose-600 font-medium rounded-lg hover:bg-rose-50 transition-colors disabled:opacity-50"
                      >
                        Decline
                      </button>
                      <button
                        onClick={() => openApproveModal(req)}
                        disabled={processing}
                        className="px-4 py-2 bg-primary hover:bg-blue-600 text-white font-medium rounded-lg shadow-sm transition-colors disabled:opacity-50"
                      >
                        Review & Approve
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Approval Modal */}
        {selectedRequest && selectedRequest.status === 'PENDING' && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden flex flex-col">
              <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
                <h3 className="text-lg font-bold text-slate-800">
                  Approve Data Sharing
                </h3>
                <p className="text-sm text-slate-500">Provide consent to {selectedRequest.employerId?.companyName}</p>
              </div>
              
              <div className="p-6 space-y-6">
                <p className="text-sm text-slate-700 bg-blue-50 p-4 rounded-lg border border-blue-100">
                  Please select the documents you authorize <strong>{selectedRequest.employerId?.companyName}</strong> to view. They will only be able to view documents matching the categories you select.
                </p>

                <div className="space-y-3">
                  {selectedRequest.requestedDocuments.map(doc => {
                    const isSelected = selectedDocsToShare.includes(doc.documentType);
                    return (
                      <div key={doc._id} className={`border rounded-xl p-4 transition-colors ${isSelected ? 'border-primary bg-primary/5' : 'border-slate-200'}`}>
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input 
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleDocShare(doc.documentType)}
                            className="w-5 h-5 text-primary border-slate-300 rounded focus:ring-primary cursor-pointer"
                          />
                          <div className="flex-1">
                            <span className="font-semibold text-slate-800">{doc.documentType} Records</span>
                            {doc.isCompulsory && (
                              <span className="ml-2 text-xs font-medium bg-rose-100 text-rose-600 px-2 py-0.5 rounded-full">Required</span>
                            )}
                          </div>
                        </label>
                      </div>
                    )
                  })}
                </div>
              </div>
              
              <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex justify-end gap-3">
                <button
                  onClick={() => setSelectedRequest(null)}
                  disabled={processing}
                  className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleStatusUpdate('APPROVED')}
                  disabled={processing || selectedDocsToShare.length === 0}
                  className="px-6 py-2 bg-primary hover:bg-blue-600 text-white font-medium rounded-lg disabled:opacity-70 transition-colors flex items-center gap-2"
                >
                  {processing ? 'Processing...' : <><ShieldCheck size={18} /> Confirm Approval</>}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default RequestsPanel;
