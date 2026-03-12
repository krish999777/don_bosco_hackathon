import React, { useContext } from 'react';
import AuthContext from '../../context/AuthContext';
import Navbar from '../../components/Navbar';
import DocumentManager from './DocumentManager';

const UserDashboard = () => {
  const { user } = useContext(AuthContext);

  if (!user) return null;

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Welcome, {user.name}</h1>
          <p className="mt-2 text-slate-600">
            Manage your verified documents and consent requests here.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            <DocumentManager />
          </div>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-slate-500">Documents Uploaded</p>
                  <p className="text-2xl font-bold text-slate-900">{user.documents?.length || 0}</p>
                </div>
                {/* Pending requests stats placeholder */}
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-500 to-emerald-400 p-6 rounded-xl shadow-sm text-white">
              <h3 className="font-semibold mb-2">Need Help?</h3>
              <p className="text-sm text-blue-50">
                Upload clear images or PDFs of your documents. Institutions can request these only with your permission.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserDashboard;
