import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-blue-500/30 overflow-hidden">
      {/* Navigation Bar */}
      <nav className="fixed w-full z-50 top-0 transition-all duration-300 bg-slate-950/80 border-b border-white/5 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer lg:ml-0 ml-4">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all overflow-hidden duration-300">
               <span className="text-white font-bold text-xl drop-shadow-sm group-hover:scale-110 transition-transform">U</span>
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              Ecosystem
            </span>
          </div>
          <div className="flex items-center gap-6 lg:mr-0 mr-4">
            <Link to="/login" className="text-slate-300 hover:text-white font-medium transition-colors text-sm sm:text-base">
              Log in
            </Link>
            <Link to="/signup" className="hidden sm:inline-flex px-5 py-2.5 rounded-full bg-white text-slate-900 font-semibold hover:bg-slate-200 hover:scale-[1.02] active:scale-[0.98] transition-all text-sm shadow-[0_0_20px_rgba(255,255,255,0.1)]">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      <main className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden flex flex-col items-center justify-center min-h-screen">
        {/* Dynamic Background Effects */}
        <div className="absolute top-1/4 -left-1/4 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-pulse-slow"></div>
        <div className="absolute top-1/3 -right-1/4 w-[600px] h-[600px] bg-indigo-500/20 rounded-full blur-[100px] mix-blend-screen pointer-events-none animate-pulse-slow delay-1000"></div>
        <div className="absolute -bottom-1/4 left-1/3 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[150px] mix-blend-screen pointer-events-none"></div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
            <span className="text-sm font-medium text-blue-200">The Unified Digital Platform</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8 leading-[1.1]">
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70">
              Securely Share
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400 animate-gradient-x pb-4">
              Verified Data.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-12 leading-relaxed">
            An integrated ecosystem enabling secure, consent-based sharing of digital information across education, employment, finance, and healthcare.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Link
              to="/signup"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] hover:scale-105 active:scale-95 transition-all duration-300"
            >
              Join the Ecosystem
            </Link>
            <Link
              to="/login"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-bold text-lg hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-sm"
            >
              Sign In to Dashboard
            </Link>
          </div>
          
          <div className="mt-20 pt-10 border-t border-white/5 flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Mock Partner Logos / Domains */}
            <div className="text-xl font-bold font-mono tracking-widest text-slate-300">EDUCATION</div>
            <div className="text-xl font-bold font-mono tracking-widest text-slate-300">EMPLOYMENT</div>
            <div className="text-xl font-bold font-mono tracking-widest text-slate-300">FINANCE</div>
            <div className="text-xl font-bold font-mono tracking-widest text-slate-300">HEALTHCARE</div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Landing;
