import { useEffect, useState } from 'react';
import Reveal from '../components/motion/Reveal';
import ProjectCard from '../components/ui/ProjectCard';
import { fetchProjects } from '../services/projectService';

const MOTION_CATEGORIES = [
  'All',
  'Motion Design',
  'Typography Animation',
  'Visual Effects',
  'Compositing',
  '3D Animation',
  'Logo Animation',
];

function BeforeAfterComparison() {
  const [position, setPosition] = useState(50);

  return (
    <div className="border hairline-border bg-void-900 p-6 lg:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-6">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-titanium-400">
            VFX Breakdown — Plate vs. Final Comp
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-silver-50">
            Before &amp; After Compositing
          </h2>
        </div>
        <span className="font-mono text-[11px] text-silver-400">
          Drag slider to inspect Nuke / ACEScct grade
        </span>
      </div>

      <div className="relative aspect-[21/9] w-full overflow-hidden border hairline-border bg-black select-none">
        {/* After (Final Comp) */}
        <img
          src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1800&q=85"
          alt="Final composited and graded frame"
          loading="lazy"
          className="h-full w-full object-cover"
        />

        {/* Before (Raw Plate) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1800&q=85"
            alt="Raw ungraded camera plate"
            loading="lazy"
            className="h-full w-full object-cover grayscale contrast-75 brightness-90"
          />
        </div>

        {/* Divider Line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-[1px] bg-titanium-300"
          style={{ left: `${position}%` }}
        >
          <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 border border-titanium-300 bg-void-950 px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-titanium-300">
            Comp
          </span>
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute left-4 top-4 border hairline-border bg-void-950/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-silver-300">
          Raw Plate
        </span>
        <span className="pointer-events-none absolute right-4 top-4 border hairline-border bg-void-950/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-titanium-300">
          Final Comp
        </span>

        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Before and after comparison slider"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
    </div>
  );
}

export default function MotionGraphicsPage() {
  const [projects, setProjects] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    fetchProjects().then(({ data }) => setProjects(data));
  }, []);

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => {
          const text = `${p.category} ${p.role} ${p.synopsis}`.toLowerCase();
          return text.includes(activeCategory.toLowerCase().split(' ')[0]);
        });

  return (
    <div className="min-h-screen bg-void-950 pt-32 pb-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-titanium-400">
            Design, 3D &amp; VFX
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-silver-50 sm:text-5xl">
            Motion Graphics &amp; VFX
          </h1>
          <p className="mt-4 max-w-xl text-base text-silver-400">
            Title sequences, kinetic typography, 3D product visualization, logo
            animation, and photoreal compositing.
          </p>
        </Reveal>

        {/* Before & After Comparison */}
        <Reveal delay={0.1} className="mt-12">
          <BeforeAfterComparison />
        </Reveal>

        {/* Category Filter */}
        <div
          role="tablist"
          aria-label="Filter motion graphics by discipline"
          className="mt-14 flex flex-wrap gap-2 border-b hairline-border pb-6"
        >
          {MOTION_CATEGORIES.map((category) => {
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

        {/* Project Cards */}
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
          {filtered.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}
