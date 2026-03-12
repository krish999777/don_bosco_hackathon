import React, { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import AuthContext from '../../context/AuthContext';
import { Search, User as UserIcon, Send, X, Check } from 'lucide-react';

const UserSearch = () => {
  const { api } = useContext(AuthContext);
  const [keyword, setKeyword] = useState('');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Modal State
  const [selectedUser, setSelectedUser] = useState(null);
  const [message, setMessage] = useState('We are reviewing your application and require these documents.');
  const [requestedDocs, setRequestedDocs] = useState([
    { documentType: 'Education', isCompulsory: true },
    { documentType: 'Identity', isCompulsory: true }
  ]);
  const [sendingRequest, setSendingRequest] = useState(false);
  const [success, setSuccess] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      const { data } = await api.get(`/employers/search?keyword=${keyword}`);
      setUsers(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error searching users');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateRequest = async (e) => {
    e.preventDefault();
    if (!selectedUser) return;

    try {
      setSendingRequest(true);
      setError('');
      
      await api.post('/employers/requests', {
        userId: selectedUser._id,
        requestedDocuments: requestedDocs,
        message
      });

      setSuccess('Request sent successfully!');
      setTimeout(() => setSuccess(''), 3000);
      closeModal();
    } catch (err) {
      setError(err.response?.data?.message || 'Error sending request');
    } finally {
      setSendingRequest(false);
    }
  };

  const openModal = (user) => {
    setSelectedUser(user);
    setSuccess('');
    setError('');
  };

  const closeModal = () => {
    setSelectedUser(null);
  };

  const toggleDoc = (type) => {
    const exists = requestedDocs.find(d => d.documentType === type);
    if (exists) {
      setRequestedDocs(requestedDocs.filter(d => d.documentType !== type));
    } else {
      setRequestedDocs([...requestedDocs, { documentType: type, isCompulsory: false }]);
    }
  };

  const toggleCompulsory = (type) => {
    setRequestedDocs(requestedDocs.map(d => 
      d.documentType === type ? { ...d, isCompulsory: !d.isCompulsory } : d
    ));
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mt-6">
      <div className="p-6 border-b border-slate-200 bg-slate-50">
        <h2 className="text-xl font-semibold text-slate-800 flex items-center gap-2 mb-4">
          <Search className="text-emerald-500" />
          Search Candidates
        </h2>
        
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Search by name..."
            className="flex-1 px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium rounded-lg disabled:opacity-70 transition-colors"
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>
      </div>

      <div className="p-6">
        {success && <div className="mb-4 p-3 bg-emerald-50 text-emerald-600 rounded-lg text-sm flex justify-between">{success}</div>}
        {error && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">{error}</div>}

        {users.length === 0 && !loading && (
          <div className="text-center text-slate-500 py-8">
            Enter a name and hit search to find candidates.
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((u) => (
            <div key={u._id} className="border border-slate-200 rounded-xl p-5 hover:border-emerald-300 hover:shadow-md transition-all flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                <UserIcon size={32} />
              </div>
              <h3 className="font-semibold text-lg text-slate-800">{u.name}</h3>
              <p className="text-slate-500 text-sm mb-4">{u.email}</p>
              
              <button
                onClick={() => openModal(u)}
                className="w-full mt-auto py-2 px-4 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 font-medium rounded-lg flex justify-center items-center gap-2 transition-colors"
              >
                <Send size={16} />
                Request Documents
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Request Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
              <h3 className="text-lg font-bold text-slate-800">Request Documents from {selectedUser.name}</h3>
              <button onClick={closeModal} className="text-slate-400 hover:text-red-500">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto">
              <form id="requestForm" onSubmit={handleCreateRequest} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Select Required Documents</label>
                  <div className="space-y-3">
                    {['Education', 'Identity', 'Healthcare', 'Finance'].map(docType => {
                      const isSelected = requestedDocs.find(d => d.documentType === docType);
                      return (
                        <div key={docType} className={`border rounded-lg p-3 flex items-center justify-between transition-colors ${isSelected ? 'border-emerald-500 bg-emerald-50/50' : 'border-slate-200'}`}>
                          <label className="flex items-center gap-3 cursor-pointer flex-1">
                            <input 
                              type="checkbox" 
                              checked={!!isSelected}
                              onChange={() => toggleDoc(docType)}
                              className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500 cursor-pointer"
                            />
                            <span className="font-medium text-slate-700">{docType} Records</span>
                          </label>
                          
                          {isSelected && (
                            <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer bg-white px-2 py-1 rounded shadow-sm border border-slate-200">
                              <input 
                                type="checkbox"
                                checked={isSelected.isCompulsory}
                                onChange={() => toggleCompulsory(docType)}
                                className="text-emerald-500 rounded focus:ring-emerald-500"
                              />
                              Compulsory
                            </label>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Message to Candidate</label>
                  <textarea
                    rows="3"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none resize-none"
                    placeholder="Provide a reason for the request..."
                  ></textarea>
                </div>
              </form>
            </div>
            
            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex justify-end gap-3">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                type="button"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="requestForm"
                disabled={sendingRequest || requestedDocs.length === 0}
                className="px-6 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium rounded-lg disabled:opacity-70 flex items-center gap-2 transition-colors"
              >
                {sendingRequest ? 'Sending...' : <><Send size={16} /> Send Request</>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserSearch;
