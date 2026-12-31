import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Reveal from '../components/motion/Reveal';
import ShowreelModal from '../components/ui/ShowreelModal';
import { VIDEO_CATEGORIES } from '../data/projects';
import { fetchProjects } from '../services/projectService';

export default function VideosPage() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    fetchProjects().then(({ data }) => {
      setVideos(data);
      setLoading(false);
    });
  }, []);

  const filtered =
    activeCategory === 'All'
      ? videos
      : videos.filter((v) => {
          const cat = (v.videoCategory || v.category || '').toLowerCase();
          return cat === activeCategory.toLowerCase();
        });

  return (
    <div className="min-h-screen bg-void-950 pt-32 pb-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-titanium-400">
            Motion &amp; Editorial Archive
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-silver-50 sm:text-5xl">
            Videos
          </h1>
          <p className="mt-4 max-w-xl text-base text-silver-400">
            Cinematic edits, music videos, commercial spots, VFX breakdowns, and
            short films.
          </p>
        </Reveal>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter videos by category"
          className="mt-10 flex flex-wrap gap-2 border-b hairline-border pb-6"
        >
          {VIDEO_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition ${
                  active
                    ? 'bg-silver-50 text-void-950 font-semibold'
                    : 'border hairline-border bg-void-900 text-silver-400 hover:border-titanium-400 hover:text-silver-100'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Video Gallery Grid */}
        {loading ? (
          <div className="py-20 text-center font-mono text-xs uppercase tracking-widest text-silver-600">
            Loading Video Archive...
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-20 text-center border hairline-border bg-void-900/40 mt-12">
            <p className="font-mono text-xs uppercase tracking-widest text-silver-400">
              No videos in &ldquo;{activeCategory}&rdquo; yet.
            </p>
          </div>
        ) : (
          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((video, idx) => (
              <motion.article
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: (idx % 3) * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col"
              >
                {/* Thumbnail + Play Button */}
                <div className="relative aspect-video w-full overflow-hidden border hairline-border bg-void-850">
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-100"
                  />
                  <div className="cinema-vignette absolute inset-0 transition-opacity duration-500 group-hover:opacity-70" />

                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3 font-mono text-[10px] uppercase tracking-[0.2em] text-silver-200">
                    <span className="border hairline-border bg-void-950/85 px-2 py-0.5">
                      {video.category}
                    </span>
                    <span className="border hairline-border bg-void-950/85 px-2 py-0.5">
                      {video.duration}
                    </span>
                  </div>

                  <button
                    type="button"
                    data-cursor="play"
                    onClick={() => setActiveVideo(video)}
                    aria-label={`Play ${video.title}`}
                    className="absolute inset-0 flex items-center justify-center focus:outline-none"
                  >
                    <span className="flex h-12 w-12 items-center justify-center border border-silver-100/40 bg-void-950/85 text-titanium-300 transition-transform duration-300 group-hover:scale-110 group-hover:border-titanium-400">
                      <Play className="h-4 w-4 fill-current ml-0.5" />
                    </span>
                  </button>
                </div>

                {/* Metadata */}
                <div className="mt-4 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-titanium-400">
                        {video.client}
                      </span>
                      <span className="font-mono text-[10px] text-silver-600">
                        {video.year}
                      </span>
                    </div>

                    <Link
                      to={`/work/${video.slug}`}
                      className="mt-1.5 inline-flex items-center gap-1.5 font-display text-lg font-semibold tracking-tight text-silver-50 transition-colors hover:text-titanium-300"
                    >
                      {video.title}
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>

                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-silver-400">
                      {video.synopsis}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      <ShowreelModal
        isOpen={Boolean(activeVideo)}
        onClose={() => setActiveVideo(null)}
        title={activeVideo?.title}
        subtitle={
          activeVideo ? `${activeVideo.client} — ${activeVideo.category}` : ''
        }
        videoUrl={activeVideo?.videoUrl}
      />
    </div>
  );
}
