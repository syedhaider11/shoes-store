import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Eye, EyeOff } from 'lucide-react';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate network delay
    await new Promise(r => setTimeout(r, 800));

    if (login(username, password)) {
      navigate('/admin');
    } else {
      setError('Invalid credentials. Try admin / admin');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden" id="login-page">
      {/* Ambient */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 -left-20 w-80 h-80 bg-accent/8 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/3 -right-20 w-72 h-72 bg-amber/6 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-md animate-scale-in">
        <div className="bg-surface-card rounded-3xl border border-border-subtle p-10 shadow-card">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-linear-to-br from-accent/20 to-amber/10 border border-accent/20 mb-5">
              <ShieldCheck size={28} className="text-accent" />
            </div>
            <h1 className="font-display text-2xl font-bold text-text-primary">Admin Access</h1>
            <p className="text-text-muted text-sm mt-2">Sign in to manage your inventory</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" id="login-form" noValidate>
            {/* Error */}
            {error && (
              <div className="bg-danger/10 border border-danger/20 text-danger px-4 py-3 rounded-xl text-sm text-center animate-scale-in" id="login-error">
                {error}
              </div>
            )}

            {/* Username */}
            <div>
              <label htmlFor="login-username" className="block text-xs uppercase tracking-widest text-text-muted mb-2 font-medium">
                Username
              </label>
              <input
                id="login-username"
                type="text"
                required
                className="w-full bg-surface border border-border-default rounded-xl px-4 py-3.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent/40 focus:ring-2 focus:ring-accent/10 transition-all"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Enter username"
                autoComplete="username"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="login-password" className="block text-xs uppercase tracking-widest text-text-muted mb-2 font-medium">
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  className="w-full bg-surface border border-border-default rounded-xl px-4 py-3.5 pr-12 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent/40 focus:ring-2 focus:ring-accent/10 transition-all"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-text-muted hover:text-text-primary transition-colors"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-linear-to-r from-accent to-accent-light text-white font-semibold text-sm uppercase tracking-widest hover:shadow-lg hover:shadow-accent/25 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-3"
              id="login-submit-btn"
            >
              {loading ? (
                <>
                  <div className="spinner" />
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>

            <p className="text-center text-[11px] text-text-muted uppercase tracking-widest pt-2">
              Demo: admin / admin
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
