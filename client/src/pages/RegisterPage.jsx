import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/logo.jpeg';

const STEPS = ['Account', 'Onboarding'];

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Account fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Onboarding fields
  const [ownershipStatus, setOwnershipStatus] = useState('');
  const [primaryUsage, setPrimaryUsage] = useState('');
  const [vehicleType, setVehicleType] = useState('');
  const [city, setCity] = useState('');

  const handleAccountNext = (e) => {
    e.preventDefault();
    setStep(1);
  };

  const handleFinalSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setStep(0);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      await register({
        fullName,
        email,
        password,
        ownsEV: ownershipStatus,
        primaryUsage,
        preferredVehicleType: vehicleType,
        city
      });
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-tealLight via-white to-brand-slateBg flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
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
          <div className="mt-7 text-center">
            <h1 className="text-3xl font-bold text-brand-emerald">Create Account</h1>
            <p className="mt-2 text-sm text-brand-slateMuted">
              Join EcoPilot to start managing your EV journey.
            </p>
          </div>

          {/* ── Step Indicator ── */}
          <div className="mt-6 flex items-center gap-2" aria-label="Registration steps">
            {STEPS.map((s, i) => (
              <div key={s} className="flex flex-1 flex-col items-center gap-1">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-all
                    ${i === step ? 'bg-brand-emerald text-white' : i < step ? 'bg-brand-teal text-white' : 'bg-slate-100 text-brand-slateMuted'}`}
                  aria-current={i === step ? 'step' : undefined}
                >
                  {i < step ? (
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : i + 1}
                </div>
                <span className={`text-xs font-medium ${i === step ? 'text-brand-emerald' : 'text-brand-slateMuted'}`}>
                  {s}
                </span>
              </div>
            ))}
            {/* Connector line */}
            <div className="absolute left-1/2 hidden" />
          </div>

          {/* ── Error Message ── */}
          {error && (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
              <p className="text-xs font-medium text-red-800 text-center">
                {error}
              </p>
            </div>
          )}

          {/* ── Step 1: Account ── */}
          {step === 0 && (
            <form id="register-account-form" className="mt-6 space-y-5" onSubmit={handleAccountNext}>
              <div>
                <label htmlFor="reg-fullname" className="form-label">Full Name</label>
                <input
                  id="reg-fullname"
                  type="text"
                  autoComplete="name"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Jane Smith"
                  className="form-input"
                />
              </div>

              <div>
                <label htmlFor="reg-email" className="form-label">Email Address</label>
                <input
                  id="reg-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@example.com"
                  className="form-input"
                />
              </div>

              <div>
                <label htmlFor="reg-password" className="form-label">Password</label>
                <div className="relative">
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min. 8 characters"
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
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="reg-confirm-password" className="form-label">Confirm Password</label>
                <input
                  id="reg-confirm-password"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat your password"
                  className="form-input"
                />
              </div>

              <button
                id="register-next-btn"
                type="submit"
                className="btn-primary w-full justify-center py-3 text-base"
              >
                Continue →
              </button>
            </form>
          )}

          {/* ── Step 2: Onboarding ── */}
          {step === 1 && (
            <form id="register-onboarding-form" className="mt-6 space-y-5" onSubmit={handleFinalSubmit}>
              <div>
                <label htmlFor="reg-ownership" className="form-label">EV Ownership Status</label>
                <select
                  id="reg-ownership"
                  required
                  value={ownershipStatus}
                  onChange={(e) => setOwnershipStatus(e.target.value)}
                  className="form-select"
                >
                  <option value="" disabled>Select status</option>
                  <option value="owner">I own an EV</option>
                  <option value="planning">Planning to buy an EV</option>
                  <option value="considering">Just exploring EVs</option>
                  <option value="fleet">Fleet / Business owner</option>
                </select>
              </div>

              <div>
                <label htmlFor="reg-usage" className="form-label">Primary Usage</label>
                <select
                  id="reg-usage"
                  required
                  value={primaryUsage}
                  onChange={(e) => setPrimaryUsage(e.target.value)}
                  className="form-select"
                >
                  <option value="" disabled>Select usage</option>
                  <option value="daily-commute">Daily Commute</option>
                  <option value="long-distance">Long Distance Travel</option>
                  <option value="city-errands">City Errands</option>
                  <option value="mixed">Mixed Use</option>
                  <option value="rideshare">Rideshare / Taxi</option>
                </select>
              </div>

              <div>
                <label htmlFor="reg-vehicle-type" className="form-label">Preferred Vehicle Type</label>
                <select
                  id="reg-vehicle-type"
                  required
                  value={vehicleType}
                  onChange={(e) => setVehicleType(e.target.value)}
                  className="form-select"
                >
                  <option value="" disabled>Select type</option>
                  <option value="hatchback">Hatchback</option>
                  <option value="sedan">Sedan</option>
                  <option value="suv">SUV / Crossover</option>
                  <option value="mpv">MPV / Van</option>
                  <option value="two-wheeler">Two-Wheeler / Scooter</option>
                </select>
              </div>

              <div>
                <label htmlFor="reg-city" className="form-label">City / Location</label>
                <input
                  id="reg-city"
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Bangalore, Mumbai, Delhi"
                  className="form-input"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(0)}
                  className="btn-secondary flex-1 justify-center py-3"
                >
                  ← Back
                </button>
                <button
                  id="register-submit-btn"
                  type="submit"
                  disabled={loading}
                  className="btn-primary flex-1 justify-center py-3"
                >
                  {loading ? 'Creating account...' : 'Create Account'}
                </button>
              </div>
            </form>
          )}

          {/* ── Links ── */}
          <div className="mt-6 flex items-center justify-center gap-4 text-sm">
            <a href="/" className="font-medium text-brand-emerald hover:text-brand-teal transition-colors">
              ← Back to Home
            </a>
            <span className="text-slate-300">|</span>
            <Link to="/login" className="font-medium text-brand-emerald hover:text-brand-teal transition-colors">
              Sign In
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-brand-slateMuted">
          Your data is securely stored.
        </p>
      </div>
    </div>
  );
}
