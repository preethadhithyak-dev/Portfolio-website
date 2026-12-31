import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Film,
  Image,
  Monitor,
  Sparkles,
  FolderKanban,
  UploadCloud,
  Settings,
  LogOut,
  ExternalLink,
  HardDrive,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchProjects } from '../services/projectService';
import { STUDIO_POSTERS } from '../data/posters';
import { STUDIO_WALLPAPERS } from '../data/wallpapers';
import { isSupabaseConfigured } from '../lib/supabase';
import MediaUploadManager from '../components/admin/MediaUploadManager';
import CategoryMediaBrowser from '../components/admin/CategoryMediaBrowser';
import ProjectCrudManager from '../components/admin/ProjectCrudManager';
import ThumbnailManager from '../components/admin/ThumbnailManager';

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'videos', label: 'Videos', icon: Film },
  { id: 'posters', label: 'Posters', icon: Image },
  { id: 'wallpapers', label: 'Wallpapers', icon: Monitor },
  { id: 'motion', label: 'Motion Graphics', icon: Sparkles },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'upload', label: 'Upload Manager', icon: UploadCloud },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function AdminDashboardPage() {
  const { user, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [projects, setProjects] = useState([]);
  const [uploadStatus, setUploadStatus] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchProjects().then(({ data }) => setProjects(data || []));
  }, []);

  const motionProjects = projects.filter((p) =>
    `${p.category} ${p.role}`.toLowerCase().includes('motion')
  );

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!isSupabaseConfigured || !supabase) {
      setUploadStatus(
        `Demo mode: "${file.name}" (${(file.size / 1024 / 1024).toFixed(2)} MB) ready. Configure Supabase Storage to persist.`
      );
      return;
    }

    setUploading(true);
    setUploadStatus('');
    try {
      const filePath = `uploads/${Date.now()}-${file.name}`;
      const { error } = await supabase.storage
        .from('media')
        .upload(filePath, file);
      if (error) throw error;
      setUploadStatus(`Uploaded "${file.name}" to media/${filePath}`);
    } catch (err) {
      setUploadStatus(`Upload failed: ${err.message}`);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-void-950 pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top Bar */}
        <div className="flex flex-col justify-between gap-4 border-b hairline-border pb-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-titanium-400">
              Deviser Visuals — Admin
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-silver-50 sm:text-3xl">
              Studio Control
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline font-mono text-[11px] text-silver-400">
              {user?.email}
            </span>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-2 border hairline-border bg-void-900 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-silver-200 transition hover:border-tally-500 hover:text-tally-500"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Sidebar / Mobile Tabs */}
          <aside className="lg:col-span-3">
            <nav
              aria-label="Admin Sections"
              className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:pb-0"
            >
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex shrink-0 items-center gap-3 px-4 py-2.5 text-left font-mono text-[11px] uppercase tracking-[0.16em] transition ${
                      active
                        ? 'border-l-2 border-titanium-400 bg-void-900 text-silver-50'
                        : 'text-silver-400 hover:bg-void-900/50 hover:text-silver-100'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main Content */}
          <section className="lg:col-span-9">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  <div className="border hairline-border bg-void-900 p-5">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-silver-600">
                      Total Videos
                    </p>
                    <p className="mt-2 font-display text-3xl font-bold text-silver-50">
                      {projects.length}
                    </p>
                  </div>
                  <div className="border hairline-border bg-void-900 p-5">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-silver-600">
                      Total Posters
                    </p>
                    <p className="mt-2 font-display text-3xl font-bold text-silver-50">
                      {STUDIO_POSTERS.length}
                    </p>
                  </div>
                  <div className="border hairline-border bg-void-900 p-5">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-silver-600">
                      Total Wallpapers
                    </p>
                    <p className="mt-2 font-display text-3xl font-bold text-silver-50">
                      {STUDIO_WALLPAPERS.length}
                    </p>
                  </div>
                  <div className="border hairline-border bg-void-900 p-5">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-silver-600">
                      Total Projects
                    </p>
                    <p className="mt-2 font-display text-3xl font-bold text-titanium-300">
                      {projects.length +
                        STUDIO_POSTERS.length +
                        STUDIO_WALLPAPERS.length}
                    </p>
                  </div>
                </div>

                {/* Storage Usage */}
                <div className="border hairline-border bg-void-900 p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <HardDrive className="h-4 w-4 text-titanium-400" />
                      <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-silver-200">
                        Storage Usage
                      </h2>
                    </div>
                    <span className="font-mono text-xs text-silver-400">
                      1.42 GB / 5.00 GB
                    </span>
                  </div>
                  <div className="mt-4 h-1.5 w-full bg-void-800">
                    <div className="h-full w-[28%] bg-titanium-400" />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'projects' && (
              <ProjectCrudManager
                projects={projects}
                setProjects={setProjects}
              />
            )}

            {(activeTab === 'videos' || activeTab === 'motion') && (
              <div className="border hairline-border bg-void-900">
                <div className="border-b hairline-border px-6 py-4">
                  <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-silver-200">
                    {activeTab === 'motion'
                      ? 'Motion Graphics & VFX'
                      : activeTab === 'videos'
                      ? 'Video Projects'
                      : 'All Projects'}
                  </h2>
                </div>
                <div className="divide-y hairline-border">
                  {(activeTab === 'motion' ? motionProjects : projects).map(
                    (item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-4 px-6 py-4"
                      >
                        <div>
                          <p className="font-display text-sm font-semibold text-silver-50">
                            {item.title}
                          </p>
                          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-silver-400">
                            {item.client} &middot; {item.category} &middot;{' '}
                            {item.year}
                          </p>
                        </div>
                        <Link
                          to={`/work/${item.slug}`}
                          className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-titanium-400 hover:text-titanium-300"
                        >
                          View
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                      </div>
                    )
                  )}
                </div>
              </div>
            )}

            {activeTab === 'posters' && (
              <div className="border hairline-border bg-void-900 divide-y hairline-border">
                {STUDIO_POSTERS.map((poster) => (
                  <div
                    key={poster.id}
                    className="flex items-center justify-between gap-4 px-6 py-4"
                  >
                    <div>
                      <p className="font-display text-sm font-semibold text-silver-50">
                        {poster.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-silver-400">
                        {poster.category} &middot; {poster.dimensions}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-silver-600">
                      {poster.year}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'wallpapers' && (
              <div className="border hairline-border bg-void-900 divide-y hairline-border">
                {STUDIO_WALLPAPERS.map((wp) => (
                  <div
                    key={wp.id}
                    className="flex items-center justify-between gap-4 px-6 py-4"
                  >
                    <div>
                      <p className="font-display text-sm font-semibold text-silver-50">
                        {wp.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-silver-400">
                        {wp.category} &middot; {wp.dimensions}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-silver-600">
                      {wp.resolution}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'upload' && (
              <>
                <MediaUploadManager />
                <ThumbnailManager
                  projects={projects}
                  setProjects={setProjects}
                />
                <CategoryMediaBrowser />
              </>
            )}

            {activeTab === 'settings' && (
              <div className="border hairline-border bg-void-900 p-8 space-y-6">
                <h2 className="font-display text-xl font-bold text-silver-50">
                  Studio Settings
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="border hairline-border bg-void-950 p-4">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-silver-600">
                      Brand Name
                    </p>
                    <p className="mt-1 text-sm text-silver-100">
                      Deviser Visuals
                    </p>
                  </div>
                  <div className="border hairline-border bg-void-950 p-4">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-silver-600">
                      Supabase Connection
                    </p>
                    <p className="mt-1 font-mono text-xs text-titanium-300">
                      {isSupabaseConfigured ? 'Connected' : 'Demo Fallback Mode'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
