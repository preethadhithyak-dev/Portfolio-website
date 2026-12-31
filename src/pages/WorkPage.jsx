import { useEffect, useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import ProjectCard from '../components/ui/ProjectCard';
import Reveal from '../components/motion/Reveal';
import { PROJECT_CATEGORIES } from '../data/projects';
import { fetchProjects } from '../services/projectService';

const SORT_OPTIONS = [
  { id: 'latest', label: 'Latest Projects' },
  { id: 'featured', label: 'Featured Projects' },
  { id: 'title', label: 'Title (A–Z)' },
];

export default function WorkPage() {
  const [projects, setProjects] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('latest');

  useEffect(() => {
    fetchProjects().then(({ data }) => setProjects(data || []));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = projects.filter((p) => {
      const matchesCat =
        activeCategory === 'All' || p.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = `${p.title} ${p.client} ${p.category} ${p.synopsis} ${p.role}`.toLowerCase();
      return haystack.includes(q);
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'featured') {
        return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      }
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      }
      return Number(b.year || 0) - Number(a.year || 0);
    });
  }, [projects, activeCategory, query, sortBy]);

  const resetFilters = () => {
    setQuery('');
    setActiveCategory('All');
    setSortBy('latest');
  };

  return (
    <div className="min-h-screen bg-void-950 pt-32 pb-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-titanium-400">
            Archive
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-silver-50 sm:text-5xl">
            Selected Work
          </h1>
          <p className="mt-4 max-w-xl text-base text-silver-400">
            Commercial edits, main title sequences, and visual essays crafted
            for global brands and independent filmmakers.
          </p>
        </Reveal>

        {/* Search & Sort Controls */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-silver-600" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, client, or keyword..."
              aria-label="Search projects"
              className="w-full border hairline-border bg-void-900 py-2.5 pl-10 pr-9 text-sm text-silver-100 placeholder:text-silver-600 focus:border-titanium-400 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-silver-400 hover:text-silver-100"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <label
              htmlFor="sort-projects"
              className="font-mono text-[10px] uppercase tracking-widest text-silver-600"
            >
              Sort
            </label>
            <select
              id="sort-projects"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border hairline-border bg-void-900 px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-wider text-silver-200 focus:border-titanium-400 focus:outline-none"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Filter */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-6 flex flex-wrap gap-2 border-b hairline-border pb-6"
        >
          {PROJECT_CATEGORIES.map((category) => {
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

        {/* Results or Empty State */}
        {filtered.length === 0 ? (
          <div className="mt-14 border hairline-border bg-void-900/50 py-20 text-center">
            <p className="font-display text-xl font-semibold text-silver-100">
              No matching projects found
            </p>
            <p className="mt-2 text-sm text-silver-400">
              Try adjusting your search keywords or clearing the category
              filter.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 border hairline-border bg-void-950 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-titanium-300 hover:border-titanium-400"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
            {filtered.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
