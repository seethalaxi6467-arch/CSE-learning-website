import React, { useState } from 'react';
import { LogOut, UserCheck, X } from 'lucide-react';
import { CourseCategory, StudentUser } from '../types/codeverse';

interface AuthModalProps {
  currentUser: StudentUser | null;
  onAuthenticate: (user: StudentUser) => void;
  onSignOut: () => void;
  onClose: () => void;
}

export function AuthModal({ currentUser, onAuthenticate, onSignOut, onClose }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [university, setUniversity] = useState('');
  const [focusTrack, setFocusTrack] = useState<CourseCategory>('AI & Data');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Enter a valid academic or personal email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (mode === 'register' && name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const derivedName =
      mode === 'register'
        ? name.trim()
        : trimmedEmail
            .split('@')[0]
            .replace(/[._-]/g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase());

    onAuthenticate({
      name: derivedName,
      email: trimmedEmail,
      university: university.trim() || 'Department of Computer Science',
      focusTrack,
      joinedDate: new Date().toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
      }),
    });
    onClose();
  };

  const handleDemoLogin = () => {
    onAuthenticate({
      name: 'Aarav Mehta',
      email: 'aarav.mehta@cse.edu',
      university: 'B.Tech Computer Science & Engineering',
      focusTrack: 'AI & Data',
      joinedDate: 'Dec 2026',
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-700/60 bg-[#070c1b] shadow-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-800 flex items-center justify-between gap-4">
          <h2 id="auth-modal-title" className="font-display text-xl font-bold text-white">
            {currentUser ? 'Student Profile' : 'Codeverse Student Portal'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close authentication dialog"
            className="w-9 h-9 rounded-lg border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {currentUser ? (
          <div className="p-6 space-y-6">
            <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/60 space-y-2">
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold">
                <UserCheck className="w-4 h-4" />
                <span>Active Student Session</span>
              </div>
              <p className="font-display text-lg font-semibold text-white">{currentUser.name}</p>
              <p className="text-sm text-slate-300">{currentUser.email}</p>
              <p className="text-xs text-slate-400">
                {currentUser.university} · {currentUser.focusTrack} · Joined {currentUser.joinedDate}
              </p>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white border border-slate-700 cursor-pointer"
              >
                Continue Learning
              </button>
              <button
                type="button"
                onClick={() => {
                  onSignOut();
                  onClose();
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-rose-200 bg-rose-600/20 border border-rose-500/40 hover:bg-rose-600/30 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 space-y-5">
            {/* Segmented Login / Register Switch */}
            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-900 border border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
                className={`py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  mode === 'login' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setError('');
                }}
                className={`py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  mode === 'register' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Register
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <>
                  <div>
                    <label htmlFor="auth-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="auth-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Mehta"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-800 bg-[#040711] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="auth-uni"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Institution / Program
                      </label>
                      <input
                        id="auth-uni"
                        type="text"
                        value={university}
                        onChange={(e) => setUniversity(e.target.value)}
                        placeholder="B.Tech CSE"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-800 bg-[#040711] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="auth-track"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Primary Track
                      </label>
                      <select
                        id="auth-track"
                        value={focusTrack}
                        onChange={(e) => setFocusTrack(e.target.value as CourseCategory)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-800 bg-[#040711] text-sm text-white focus:outline-none focus:border-cyan-400"
                      >
                        <option value="Systems">Systems</option>
                        <option value="Web Engineering">Web Engineering</option>
                        <option value="AI & Data">AI & Data</option>
                      </select>
                    </div>
                  </div>
                </>
              )}

              <div>
                <label htmlFor="auth-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Email Address
                </label>
                <input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@university.edu"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-800 bg-[#040711] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label htmlFor="auth-pass" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Password
                </label>
                <input
                  id="auth-pass"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-800 bg-[#040711] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs text-rose-400 font-medium">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all cursor-pointer"
              >
                {mode === 'login' ? 'Sign In to Codeverse' : 'Create Student Account'}
              </button>
            </form>

            <div className="pt-3 border-t border-slate-800/80 text-center">
              <button
                type="button"
                onClick={handleDemoLogin}
                className="text-xs font-medium text-cyan-400 hover:text-cyan-300 cursor-pointer"
              >
                Use Sample Student Profile (Aarav Mehta)
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
