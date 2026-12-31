import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import Reveal from '../components/motion/Reveal';
import { STUDIO_POSTERS, POSTER_CATEGORIES } from '../data/posters';

export default function PostersPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [zoomed, setZoomed] = useState(false);

  const filtered =
    activeCategory === 'All'
      ? STUDIO_POSTERS
      : STUDIO_POSTERS.filter((p) => p.category === activeCategory);

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
    setZoomed(false);
  }, []);

  const showPrev = useCallback(() => {
    setZoomed(false);
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + filtered.length) % filtered.length
    );
  }, [filtered.length]);

  const showNext = useCallback(() => {
    setZoomed(false);
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filtered.length
    );
  }, [filtered.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activePoster =
    selectedIndex !== null ? filtered[selectedIndex] : null;

  return (
    <div className="min-h-screen bg-void-950 pt-32 pb-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-titanium-400">
            Print &amp; Key Art
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-silver-50 sm:text-5xl">
            Posters
          </h1>
          <p className="mt-4 max-w-xl text-base text-silver-400">
            Theatrical one-sheets, typographic monographs, and limited-edition
            print compositions.
          </p>
        </Reveal>

        {/* Category Filter */}
        <div
          role="tablist"
          aria-label="Filter posters by category"
          className="mt-10 flex flex-wrap gap-2 border-b hairline-border pb-6"
        >
          {POSTER_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedIndex(null);
                }}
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

        {/* Responsive Masonry / Editorial Grid */}
        <div className="mt-14 columns-1 gap-8 space-y-8 sm:columns-2 lg:columns-3">
          {filtered.map((poster, idx) => (
            <motion.article
              key={poster.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: (idx % 3) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="block w-full text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-titanium-400"
              >
                <div
                  className={`relative w-full overflow-hidden border hairline-border bg-void-850 ${poster.aspect}`}
                >
                  <img
                    src={poster.imageUrl}
                    alt={poster.title}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-95 transition-transform duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-100"
                  />
                  <div className="cinema-vignette absolute inset-0 opacity-60 transition-opacity duration-500 group-hover:opacity-30" />
                  <div className="absolute right-3 bottom-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 border hairline-border bg-void-950/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-titanium-300">
                      <ZoomIn className="h-3 w-3" />
                      Inspect
                    </span>
                  </div>
                </div>

                <div className="mt-3.5 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-titanium-400">
                      {poster.category}
                    </p>
                    <h2 className="mt-1 font-display text-lg font-semibold text-silver-50 group-hover:text-titanium-300 transition-colors">
                      {poster.title}
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-silver-600">
                    {poster.year}
                  </span>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activePoster && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePoster.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-void-950/95 p-4 md:p-8"
            onClick={closeLightbox}
          >
            {/* Top Bar */}
            <div
              className="flex items-center justify-between border-b hairline-border pb-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-titanium-400">
                  {activePoster.category} &mdash; {activePoster.year}
                </p>
                <h2 className="font-display text-lg font-semibold text-silver-50">
                  {activePoster.title}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                  className="inline-flex items-center gap-1.5 border hairline-border bg-void-900 px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-silver-200 hover:border-titanium-400 hover:text-titanium-300"
                >
                  {zoomed ? (
                    <>
                      <ZoomOut className="h-3.5 w-3.5" /> 1x
                    </>
                  ) : (
                    <>
                      <ZoomIn className="h-3.5 w-3.5" /> Zoom
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="border hairline-border bg-void-900 p-2 text-silver-300 hover:border-titanium-400 hover:text-silver-50"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Image Stage */}
            <div
              className="relative flex flex-1 items-center justify-center overflow-auto py-6"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.img
                key={activePoster.id}
                src={activePoster.imageUrl}
                alt={activePoster.title}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: zoomed ? 1.65 : 1 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setZoomed((z) => !z)}
                className={`max-h-[75vh] w-auto object-contain border hairline-border ${
                  zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
                }`}
              />
            </div>

            {/* Bottom Navigation */}
            <div
              className="flex items-center justify-between border-t hairline-border pt-4"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-silver-600">
                {activePoster.dimensions}
              </span>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous poster"
                  className="inline-flex items-center gap-1.5 border hairline-border bg-void-900 px-3.5 py-2 font-mono text-[10px] uppercase tracking-widest text-silver-200 hover:border-titanium-400 hover:text-titanium-300"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Prev
                </button>
                <span className="font-mono text-[11px] text-silver-400">
                  {selectedIndex + 1} / {filtered.length}
                </span>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next poster"
                  className="inline-flex items-center gap-1.5 border hairline-border bg-void-900 px-3.5 py-2 font-mono text-[10px] uppercase tracking-widest text-silver-200 hover:border-titanium-400 hover:text-titanium-300"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
