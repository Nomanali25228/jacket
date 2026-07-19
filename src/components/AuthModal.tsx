"use client";

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { X, Lock, Mail, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AuthModal: React.FC = () => {
  const { isAuthOpen, setIsAuthOpen, login, register } = useCart();
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  
  // Login fields
  const [loginEmail, setLoginEmail] = useState('');
  
  // Register fields
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');

  const [error, setError] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail) {
      setError('Please fill in all fields');
      return;
    }
    // Simple email validation regex
    if (!/\S+@\S+\.\S+/.test(loginEmail)) {
      setError('Please enter a valid email address');
      return;
    }
    setError('');
    login(loginEmail);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail) {
      setError('Please fill in all fields');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(regEmail)) {
      setError('Please enter a valid email address');
      return;
    }
    setError('');
    register(regName, regEmail);
  };

  return (
    <AnimatePresence>
      {isAuthOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsAuthOpen(false)}
            className="fixed inset-0 bg-black cursor-pointer"
          />

          {/* Modal Container */}
          <div className="flex min-h-screen items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative z-50 w-full max-w-md bg-paper border border-ink p-8 shadow-2xl focus:outline-none"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsAuthOpen(false)}
                className="absolute top-4 right-4 p-2 border border-ink/5 hover:border-ink transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5 text-ink" />
              </button>

              {/* Title Section */}
              <div className="text-center pb-6 border-b border-ink/15">
                <span className="text-[10px] font-display font-bold tracking-widest text-accent-red uppercase">MAISON ACCESS</span>
                <h2 className="text-2xl font-display font-extrabold tracking-tight text-ink uppercase mt-0.5">MEMBER PROFILE</h2>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-ink mt-6">
                <button
                  onClick={() => { setActiveTab('login'); setError(''); }}
                  className={`flex-1 py-3 font-display font-bold text-xs tracking-widest uppercase transition-all ${
                    activeTab === 'login'
                      ? 'border-t-2 border-x border-ink bg-paper text-ink'
                      : 'border-b border-transparent text-ink/40 hover:text-ink'
                  }`}
                >
                  LOG IN
                </button>
                <button
                  onClick={() => { setActiveTab('register'); setError(''); }}
                  className={`flex-1 py-3 font-display font-bold text-xs tracking-widest uppercase transition-all ${
                    activeTab === 'register'
                      ? 'border-t-2 border-x border-ink bg-paper text-ink'
                      : 'border-b border-transparent text-ink/40 hover:text-ink'
                  }`}
                >
                  CREATE ACCOUNT
                </button>
              </div>

              {/* Tab Contents */}
              <div className="mt-6">
                {error && (
                  <div className="mb-4 p-3 bg-accent-red/10 border border-accent-red text-accent-red font-display text-[10px] tracking-wide font-extrabold uppercase text-center">
                    {error}
                  </div>
                )}

                {activeTab === 'login' ? (
                  <form onSubmit={handleLoginSubmit} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/60 uppercase">EMAIL ADDRESS</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40" />
                        <input
                          type="email"
                          required
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                          placeholder="your.email@maison.com"
                          className="w-full bg-paper border border-ink/20 focus:border-ink p-3 pl-10 text-xs font-semibold focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/60 uppercase">PASSWORD</label>
                        <button type="button" className="text-[9px] font-semibold text-accent-red hover:underline uppercase">FORGOT?</button>
                      </div>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40" />
                        <input
                          type="password"
                          required
                          defaultValue="••••••••"
                          className="w-full bg-paper border border-ink/20 focus:border-ink p-3 pl-10 text-xs font-semibold focus:outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="btn-brutalist w-full py-3.5 text-xs font-extrabold tracking-wider mt-4"
                    >
                      LOG IN TO ACCOUNT
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleRegisterSubmit} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/60 uppercase">FULL NAME</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40" />
                        <input
                          type="text"
                          required
                          value={regName}
                          onChange={(e) => setRegName(e.target.value)}
                          placeholder="ALEXANDER VANE"
                          className="w-full bg-paper border border-ink/20 focus:border-ink p-3 pl-10 text-xs font-semibold focus:outline-none uppercase"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/60 uppercase">EMAIL ADDRESS</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40" />
                        <input
                          type="email"
                          required
                          value={regEmail}
                          onChange={(e) => setRegEmail(e.target.value)}
                          placeholder="alexander@maison.com"
                          className="w-full bg-paper border border-ink/20 focus:border-ink p-3 pl-10 text-xs font-semibold focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/60 uppercase">DESIRED PASSWORD</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40" />
                        <input
                          type="password"
                          required
                          placeholder="MINIMUM 8 CHARACTERS"
                          className="w-full bg-paper border border-ink/20 focus:border-ink p-3 pl-10 text-xs font-semibold focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex items-start gap-2 pt-1">
                      <input type="checkbox" required id="terms" className="mt-0.5 cursor-pointer accent-ink" />
                      <label htmlFor="terms" className="text-[10px] text-ink/75 leading-tight select-none cursor-pointer">
                        I pledge to receive editorial updates, collection lookbooks, and agree to the archival regulations.
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="btn-brutalist w-full py-3.5 text-xs font-extrabold tracking-wider mt-4"
                    >
                      CREATE NEW MEMBERSHIP
                    </button>
                  </form>
                )}
              </div>

              {/* Footer */}
              <div className="mt-6 pt-4 border-t border-ink/10 text-center">
                <span className="text-[9px] font-serif italic text-ink/40">
                  Secured via encrypted protocol. Standard terms and privacy rules apply.
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
