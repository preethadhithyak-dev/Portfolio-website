import { LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AdminDashboardPage() {
  const { user, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-void-950 pt-32 pb-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-b hairline-border pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-titanium-400">
              Authenticated Session
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold text-silver-50">
              Studio Dashboard
            </h1>
            <p className="mt-1 font-mono text-xs text-silver-400">
              Signed in as {user?.email}
            </p>
          </div>

          <button
            type="button"
            onClick={signOut}
            className="inline-flex items-center gap-2 border hairline-border bg-void-900 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-silver-200 transition hover:border-tally-500 hover:text-tally-500"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="border hairline-border bg-void-900 p-6">
            <p className="font-mono text-[10px] uppercase tracking-widest text-silver-600">
              Portfolio
            </p>
            <p className="mt-2 font-display text-xl font-semibold text-silver-50">
              Projects &amp; Reels
            </p>
            <p className="mt-2 text-xs text-silver-400">
              Manage published films, thumbnails, and metadata in Supabase.
            </p>
          </div>

          <div className="border hairline-border bg-void-900 p-6">
            <p className="font-mono text-[10px] uppercase tracking-widest text-silver-600">
              Commissions
            </p>
            <p className="mt-2 font-display text-xl font-semibold text-silver-50">
              Client Inquiries
            </p>
            <p className="mt-2 text-xs text-silver-400">
              Review incoming project briefs submitted via the Contact page.
            </p>
          </div>

          <div className="border hairline-border bg-void-900 p-6">
            <p className="font-mono text-[10px] uppercase tracking-widest text-silver-600">
              Security
            </p>
            <p className="mt-2 font-display text-xl font-semibold text-silver-50">
              RLS Protected
            </p>
            <p className="mt-2 text-xs text-silver-400">
              Write access is restricted to authenticated studio owners.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
