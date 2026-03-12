import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Landing from './pages/Landing/Landing';
import Login from './pages/Login/Login';
import Signup from './pages/Signup/Signup';
import UserDashboard from './pages/UserDashboard/UserDashboard';
import RequestsPanel from './pages/UserDashboard/RequestsPanel';
import EmployerDashboard from './pages/EmployerDashboard/EmployerDashboard';
import UserSearch from './pages/EmployerDashboard/UserSearch';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
          {/* Header can go here if needed globally */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              {/* Added basic routes for navigation after login */}
              <Route path="/user/dashboard" element={<UserDashboard />} />
              <Route path="/user/requests" element={<RequestsPanel />} />
              <Route path="/employer/dashboard" element={<EmployerDashboard />} />
              <Route path="/employer/search" element={<UserSearch />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
