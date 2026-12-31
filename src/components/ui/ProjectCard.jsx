import { Link } from 'react-router-dom';
import { Play, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProjectCard({ project, index = 0, variant = 'standard' }) {
  const isWide = variant === 'wide';

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay: (index % 2) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ willChange: 'transform, opacity' }}
      className={`group relative ${isWide ? 'md:col-span-2' : ''}`}
    >
      <Link
        to={`/work/${project.slug}`}
        data-cursor="project"
        className="block focus:outline-none focus-visible:ring-1 focus-visible:ring-titanium-400"
      >
        <div
          className={`relative w-full overflow-hidden bg-void-850 border hairline-border ${
            isWide ? 'aspect-[16/9] md:aspect-[21/9]' : 'aspect-[16/10]'
          }`}
        >
          <motion.img
            src={project.thumbnailUrl}
            alt={`${project.title} — ${project.client}`}
            loading="lazy"
            initial={{ scale: 1.07, opacity: 0.75 }}
            whileInView={{ scale: 1, opacity: 0.92 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-100"
          />
          <div className="cinema-vignette absolute inset-0 transition-opacity duration-500 group-hover:opacity-70" />

          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 font-mono text-[10px] uppercase tracking-[0.2em] text-silver-200">
            <span className="border hairline-border bg-void-950/85 px-2.5 py-1">
              {project.aspectRatio || '16:9'}
            </span>
            <span className="border hairline-border bg-void-950/85 px-2.5 py-1">
              {project.duration}
            </span>
          </div>

          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="flex h-14 w-14 items-center justify-center border border-silver-100/40 bg-void-950/85 text-titanium-300 transition-transform duration-300 group-hover:scale-105">
              <Play className="h-5 w-5 fill-current ml-0.5" />
            </span>
          </div>
        </div>

        <div className="mt-5 flex items-start justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-titanium-400">
              {project.category} &mdash; {project.client}
            </p>
            <h3 className="mt-1.5 inline-flex items-center gap-2 font-display text-xl font-semibold tracking-tight text-silver-50 group-hover:text-titanium-300 transition-colors sm:text-2xl">
              {project.title}
              <ArrowUpRight className="h-4 w-4 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
            </h3>
            {project.synopsis && (
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-silver-400">
                {project.synopsis}
              </p>
            )}
          </div>
          <span className="shrink-0 font-mono text-xs text-silver-600 pt-1">
            {project.year}
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
