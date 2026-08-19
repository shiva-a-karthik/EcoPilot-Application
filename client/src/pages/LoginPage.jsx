import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/logo.jpeg';
export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const user = await login({ email, password });
      // Admins go straight to the Admin Dashboard
      navigate(user?.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-tealLight via-white to-brand-slateBg flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="rounded-3xl border border-slate-200 bg-white shadow-premium p-8">

          {/* ── Logo ── */}
          <div className="flex justify-center">
            <a
              href="/"
              className="flex items-center gap-3 rounded-lg p-1 focus:outline-none focus:ring-2 focus:ring-brand-teal focus:ring-offset-2"
              aria-label="EcoPilot home"
            >
              <div className="rounded-xl border border-brand-tealBorder bg-white p-1 shadow-sm">
                <img
                  src={logo}
                  alt="EcoPilot Logo"
                  className="h-10 w-10 rounded-lg object-contain"
                />
              </div>
              <div>
                <span className="block text-xl font-bold tracking-tight text-brand-emerald">EcoPilot</span>
                <span className="block text-xs text-brand-slateMuted">Smart EV Ownership Assistant</span>
              </div>
            </a>
          </div>

          {/* ── Heading ── */}
          <div className="mt-8 text-center">
            <h1 className="text-3xl font-bold text-brand-emerald">Welcome Back</h1>
            <p className="mt-2 text-sm text-brand-slateMuted">
              Sign in to continue your EcoPilot experience.
            </p>
          </div>

          {/* ── Error Message ── */}
          {error && (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
              <p className="text-xs font-medium text-red-800 text-center">
                {error}
              </p>
            </div>
          )}

          {/* ── Form ── */}
          <form id="react-login-form" className="mt-6 space-y-5" onSubmit={handleSubmit} noValidate>
            {/* Email */}
            <div>
              <label htmlFor="login-email" className="form-label">
                Email Address
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="form-input"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="login-password" className="form-label">
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="form-input pr-11"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-brand-slateMuted hover:text-brand-slateDark"
                  onClick={() => setShowPassword(v => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round"
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              id="login-submit-btn"
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center py-3 text-base"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          {/* ── Links ── */}
          <div className="mt-6 flex items-center justify-center gap-4 text-sm">
            <a
              href="/"
              className="font-medium text-brand-emerald hover:text-brand-teal transition-colors"
            >
              ← Back to Home
            </a>
            <span className="text-slate-300">|</span>
            <Link
              to="/register"
              className="font-medium text-brand-emerald hover:text-brand-teal transition-colors"
            >
              Create Account
            </Link>
          </div>
        </div>

        {/* Footer note */}
        <p className="mt-6 text-center text-xs text-brand-slateMuted">
          Welcome to the EcoPilot Dashboard.
        </p>
      </div>
    </div>
  );
}
