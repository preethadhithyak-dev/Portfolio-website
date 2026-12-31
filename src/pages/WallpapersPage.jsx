import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Maximize2, X } from 'lucide-react';
import Reveal from '../components/motion/Reveal';
import { STUDIO_WALLPAPERS, WALLPAPER_CATEGORIES } from '../data/wallpapers';

export default function WallpapersPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [preview, setPreview] = useState(null);

  const filtered =
    activeCategory === 'All'
      ? STUDIO_WALLPAPERS
      : STUDIO_WALLPAPERS.filter((w) => w.category === activeCategory);

  useEffect(() => {
    if (!preview) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreview(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [preview]);

  const handleDownload = async (wallpaper) => {
    try {
      const response = await fetch(wallpaper.imageUrl);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${wallpaper.title.toLowerCase().replace(/\s+/g, '-')}.jpg`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      window.open(wallpaper.imageUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="min-h-screen bg-void-950 pt-32 pb-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-titanium-400">
            Digital Frames
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-silver-50 sm:text-5xl">
            Wallpapers
          </h1>
          <p className="mt-4 max-w-xl text-base text-silver-400">
            High-resolution desktop, mobile, and ultrawide stills graded in
            ACEScct. Free for personal display use.
          </p>
        </Reveal>

        {/* Category Filter */}
        <div
          role="tablist"
          aria-label="Filter wallpapers by category"
          className="mt-10 flex flex-wrap gap-2 border-b hairline-border pb-6"
        >
          {WALLPAPER_CATEGORIES.map((category) => {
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

        {/* Wallpapers Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: (idx % 3) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col border hairline-border bg-void-900/50"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-void-850">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-100"
                />
                <div className="cinema-vignette absolute inset-0 opacity-60 transition-opacity duration-500 group-hover:opacity-30" />

                <button
                  type="button"
                  onClick={() => setPreview(item)}
                  aria-label={`Fullscreen preview ${item.title}`}
                  className="absolute right-3 top-3 border hairline-border bg-void-950/85 p-2 text-silver-200 opacity-0 transition-opacity duration-300 group-hover:opacity-100 hover:border-titanium-400 hover:text-titanium-300"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 p-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-titanium-400">
                    {item.category}
                  </p>
                  <h2 className="mt-1 font-display text-base font-semibold text-silver-50">
                    {item.title}
                  </h2>
                  <p className="mt-1 font-mono text-[10px] text-silver-600">
                    {item.dimensions} &middot; {item.resolution}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleDownload(item)}
                  aria-label={`Download ${item.title}`}
                  className="shrink-0 inline-flex items-center gap-1.5 border hairline-border bg-void-950 px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-silver-200 transition hover:border-titanium-400 hover:text-titanium-300"
                >
                  <Download className="h-3.5 w-3.5" />
                  Save
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Fullscreen Preview Modal */}
      <AnimatePresence>
        {preview && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={preview.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-void-950/95 p-4 md:p-8"
            onClick={() => setPreview(null)}
          >
            <div
              className="flex items-center justify-between border-b hairline-border pb-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-titanium-400">
                  {preview.dimensions} &middot; {preview.resolution}
                </p>
                <h2 className="font-display text-lg font-semibold text-silver-50">
                  {preview.title}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleDownload(preview)}
                  className="inline-flex items-center gap-1.5 bg-silver-50 px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-void-950 hover:bg-titanium-300"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </button>
                <button
                  type="button"
                  onClick={() => setPreview(null)}
                  aria-label="Close preview"
                  className="border hairline-border bg-void-900 p-2 text-silver-300 hover:border-titanium-400 hover:text-silver-50"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              className="flex flex-1 items-center justify-center py-6"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={preview.imageUrl}
                alt={preview.title}
                className="max-h-[78vh] w-auto object-contain border hairline-border"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
