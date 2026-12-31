import { useState } from 'react';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import { Lock, ArrowUpRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AdminLoginPage() {
  const { signIn, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/admin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await signIn(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-void-950 px-6 pt-24 pb-20">
      <div className="w-full max-w-md border hairline-border bg-void-900 p-8">
        <div className="flex items-center gap-2.5 text-titanium-400">
          <Lock className="h-4 w-4" />
          <span className="font-mono text-[10px] uppercase tracking-[0.25em]">
            Studio Owner Access
          </span>
        </div>

        <h1 className="mt-4 font-display text-2xl font-bold text-silver-50">
          Deviser Visuals Admin
        </h1>
        <p className="mt-2 text-xs text-silver-400">
          Sign in with your Supabase studio owner account.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label
              htmlFor="admin-email"
              className="block font-mono text-[10px] uppercase tracking-widest text-silver-400"
            >
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full border hairline-border bg-void-950 px-4 py-3 text-sm text-silver-50 focus:border-titanium-400 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block font-mono text-[10px] uppercase tracking-widest text-silver-400"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full border hairline-border bg-void-950 px-4 py-3 text-sm text-silver-50 focus:border-titanium-400 focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="font-mono text-xs text-tally-500">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 bg-silver-50 px-5 py-3 text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-void-950 transition hover:bg-titanium-300 disabled:opacity-60"
          >
            {submitting ? 'Authenticating...' : 'Sign In'}
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
