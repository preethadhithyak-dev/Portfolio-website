import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Share2, Check } from 'lucide-react';
import { fetchProjectBySlug, fetchProjects } from '../services/projectService';
import CinemaPlayer from '../components/ui/CinemaPlayer';
import ProjectCard from '../components/ui/ProjectCard';
import Reveal from '../components/motion/Reveal';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setLoading(true);
    Promise.all([fetchProjectBySlug(slug), fetchProjects()]).then(
      ([projRes, allRes]) => {
        setProject(projRes.data);
        const others = (allRes.data || [])
          .filter((p) => p.slug !== slug)
          .slice(0, 2);
        setRelated(others);
        setLoading(false);
      }
    );
  }, [slug]);

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-void-950 pt-20">
        <p className="font-mono text-xs uppercase tracking-widest text-silver-400">
          Loading Project...
        </p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-void-950 px-6 pt-20 text-center">
        <h1 className="font-display text-3xl font-bold text-silver-50">
          Project Not Found
        </h1>
        <Link
          to="/work"
          className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-titanium-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Archive
        </Link>
      </div>
    );
  }

  const softwareList = project.software || [
    'Premiere Pro',
    'After Effects',
    'DaVinci Resolve Studio',
  ];

  const creativeProcess =
    project.process ||
    'Developed from initial treatment and rhythm assembly through online compositing, custom typographic motion, and ACEScct color finishing.';

  return (
    <article className="min-h-screen bg-void-950 pt-28 pb-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Top Navigation & Share */}
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-silver-400 hover:text-titanium-300 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Archive
          </Link>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-2 border hairline-border bg-void-900 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-silver-300 transition hover:border-titanium-400 hover:text-titanium-300"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-titanium-400" />
                Link Copied
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5" />
                Share
              </>
            )}
          </button>
        </div>

        {/* Header */}
        <Reveal className="mt-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-titanium-400">
            {project.category} &mdash; {project.client}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-silver-50 sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>
        </Reveal>

        {/* Main Preview */}
        <div className="mt-10">
          {project.videoUrl ? (
            <CinemaPlayer
              src={project.videoUrl}
              poster={project.thumbnailUrl}
              title={project.title}
            />
          ) : (
            <div className="overflow-hidden border hairline-border bg-void-900">
              <img
                src={project.thumbnailUrl}
                alt={project.title}
                className="w-full object-cover"
              />
            </div>
          )}
        </div>

        {/* Editorial Body + Metadata Sidebar */}
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-silver-400">
                Description
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-silver-200">
                {project.synopsis}
              </p>
            </div>

            <div className="border-t hairline-border pt-10">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-silver-400">
                Creative Process
              </h2>
              <p className="mt-4 text-base leading-relaxed text-silver-300">
                {creativeProcess}
              </p>
            </div>

            {project.deliverables && (
              <div className="border-t hairline-border pt-10">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-silver-400">
                  Deliverables
                </h3>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {project.deliverables.map((item) => (
                    <span
                      key={item}
                      className="border hairline-border bg-void-900 px-4 py-1.5 font-mono text-xs text-silver-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Additional Stills / Gallery */}
            {project.gallery && project.gallery.length > 0 && (
              <div className="border-t hairline-border pt-10">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-silver-400">
                  Additional Frames
                </h3>
                <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {project.gallery.map((media, idx) => (
                    <div
                      key={idx}
                      className="overflow-hidden border hairline-border bg-void-900"
                    >
                      <img
                        src={media}
                        alt={`${project.title} frame ${idx + 1}`}
                        loading="lazy"
                        className="aspect-video w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="h-fit space-y-6 border hairline-border bg-void-900 p-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-silver-600">
                Role
              </p>
              <p className="mt-1 text-sm text-silver-100">{project.role}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-silver-600">
                  Creation Date
                </p>
                <p className="mt-1 font-mono text-sm text-silver-100">
                  {project.year}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-silver-600">
                  Runtime
                </p>
                <p className="mt-1 font-mono text-sm text-silver-100">
                  {project.duration}
                </p>
              </div>
            </div>

            <div className="border-t hairline-border pt-5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-silver-600">
                Software Used
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {softwareList.map((sw) => (
                  <span
                    key={sw}
                    className="border hairline-border bg-void-950 px-2.5 py-1 font-mono text-[10px] text-silver-300"
                  >
                    {sw}
                  </span>
                ))}
              </div>
            </div>

            {project.credits && (
              <div className="border-t hairline-border pt-5 space-y-3">
                <p className="font-mono text-[10px] uppercase tracking-widest text-silver-600">
                  Credits
                </p>
                {Object.entries(project.credits).map(([key, value]) => (
                  <div key={key} className="flex justify-between text-xs">
                    <span className="font-mono uppercase text-silver-400">
                      {key}
                    </span>
                    <span className="text-silver-100">{value}</span>
                  </div>
                ))}
              </div>
            )}

            <Link
              to="/contact"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 bg-silver-50 px-5 py-3 text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-void-950 transition hover:bg-titanium-300"
            >
              Inquire About Similar Work
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </aside>
        </div>

        {/* Related Projects */}
        {related.length > 0 && (
          <section className="mt-24 border-t hairline-border pt-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-titanium-400">
              Continue Watching
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-silver-50">
              Related Projects
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {related.map((item, idx) => (
                <ProjectCard key={item.id} project={item} index={idx} />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
