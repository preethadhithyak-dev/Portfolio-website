import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Play, ArrowUpRight, Film, Layers, Sparkles } from 'lucide-react';
import ProjectCard from '../components/ui/ProjectCard';
import ShowreelModal from '../components/ui/ShowreelModal';
import Reveal from '../components/motion/Reveal';
import { fetchProjects } from '../services/projectService';

gsap.registerPlugin(ScrollTrigger);

const CAPABILITIES = [
  {
    icon: Film,
    title: 'Editorial & Pacing',
    description:
      'Commercial, narrative, and documentary offline/online editing. Rhythm-first assembly built around sound and emotional arc.',
  },
  {
    icon: Layers,
    title: 'Motion & Title Design',
    description:
      'Main title sequences, 3D product visualization, and bespoke typographic systems engineered in Cinema 4D and After Effects.',
  },
  {
    icon: Sparkles,
    title: 'Color & Finishing',
    description:
      'ACEScct color pipelines, photochemical film emulation, and broadcast/theatrical mastering in DaVinci Resolve Studio.',
  },
];

const CLIENTS = ['Polestar', 'A24', 'Nike ACG', 'Sonos', 'Leica', 'Rivian'];

export default function HomePage() {
  const heroRef = useRef(null);
  const heroMediaRef = useRef(null);
  const [projects, setProjects] = useState([]);
  const [reelOpen, setReelOpen] = useState(false);

  useEffect(() => {
    fetchProjects().then(({ data }) => {
      setProjects(data.filter((p) => p.featured).slice(0, 4));
    });
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroMediaRef.current) {
        gsap.to(heroMediaRef.current, {
          yPercent: 14,
          scale: 1.05,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      gsap.utils.toArray('.gsap-section-reveal').forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    }, heroRef.current?.parentElement || undefined);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Full-Screen Cinematic Hero */}
      <section
        ref={heroRef}
        className="relative flex min-h-screen flex-col justify-end overflow-hidden pt-28 pb-14 lg:pb-20"
      >
        {/* Full-screen cinematic background */}
        <div ref={heroMediaRef} className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=2000&q=80"
            alt="Deviser Visuals cinema production frame"
            className="h-full w-full object-cover opacity-40"
          />
          <div className="cinema-vignette absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-void-950 via-void-950/35 to-transparent" />
        </div>

        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
          <div className="max-w-5xl">
            {/* Professional Editor Designation */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono text-[11px] uppercase tracking-[0.26em] text-titanium-400"
            >
              Lead Film Editor &amp; Motion Director
            </motion.p>

            {/* Large Creative Brand Typography */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-display text-5xl font-bold leading-[0.95] tracking-tight text-silver-50 sm:text-7xl lg:text-[6.5rem]"
            >
              DEVISER{' '}
              <span className="font-serif italic font-normal text-silver-200">
                VISUALS
              </span>
            </motion.h1>

            {/* Short Creative Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-lg text-base font-light leading-relaxed text-silver-200/85 sm:text-lg"
            >
              Crafting rhythm, tension, and visual permanence for cinema and
              culture.
            </motion.p>

            {/* Explore My Work + Watch Reel */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/work"
                className="inline-flex items-center gap-2.5 bg-silver-50 px-7 py-3.5 text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-void-950 transition hover:bg-titanium-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-titanium-400"
              >
                Explore My Work
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <button
                type="button"
                data-cursor="play"
                onClick={() => setReelOpen(true)}
                className="inline-flex items-center gap-2.5 border border-silver-100/20 bg-void-900/70 px-6 py-3.5 text-[11px] font-mono uppercase tracking-[0.2em] text-silver-100 transition hover:border-titanium-400 hover:text-titanium-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-titanium-400"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Watch Reel
              </button>
            </motion.div>
          </div>

          {/* Subtle Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-16 flex items-center justify-between border-t hairline-border pt-6"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-silver-600">
              24.00 FPS — REC.709
            </span>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-silver-400">
                Scroll
              </span>
              <span className="relative h-6 w-[1px] overflow-hidden bg-void-700">
                <motion.span
                  animate={{ y: ['-100%', '100%'] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                  className="absolute inset-x-0 top-0 h-1/2 bg-titanium-400"
                />
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Selected Works */}
      <section className="border-t hairline-border bg-void-950 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-titanium-400">
                  Selected Works
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-silver-50 sm:text-4xl">
                  Recent Commissions
                </h2>
              </div>
              <Link
                to="/work"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-silver-400 hover:text-titanium-300 transition-colors"
              >
                View All Projects
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2">
            {projects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                variant={idx === 0 || idx === 3 ? 'wide' : 'standard'}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Section Preview */}
      <section className="gsap-section-reveal border-t hairline-border bg-void-900/40 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Portrait Placeholder */}
            <Reveal className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden border hairline-border bg-void-850">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80"
                  alt="Founder and Lead Editor at Deviser Visuals"
                  loading="lazy"
                  className="h-full w-full object-cover grayscale contrast-110 transition-all duration-700 hover:grayscale-0"
                />
                <div className="cinema-vignette absolute inset-0 pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 border-t hairline-border bg-void-950/90 px-5 py-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-silver-200">
                    Founder &amp; Lead Editor — Deviser Visuals
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Editorial Bio, Philosophy, Skills & Software */}
            <div className="lg:col-span-7 lg:pl-8">
              <Reveal>
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-titanium-400">
                  About The Editor
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-silver-50 sm:text-4xl text-balance">
                  A visual storyteller obsessed with{' '}
                  <span className="font-serif italic font-normal text-silver-200">
                    rhythm
                  </span>
                  , restraint, and cinema.
                </h2>
                <p className="mt-5 text-base leading-relaxed text-silver-300/90">
                  I am an independent film editor, motion graphics artist, and
                  visual effects specialist. Over the past seven years, I have
                  partnered with directors, agencies, and cultural brands to
                  shape raw footage into cohesive, emotionally resonant films.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-silver-400">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-silver-200 mr-2">
                    Philosophy:
                  </span>
                  Every cut should earn its place. Whether assembling a 90-second
                  commercial or designing a main title sequence, I treat pacing
                  as music and negative space as a storytelling tool.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-8 grid grid-cols-1 gap-6 border-t hairline-border pt-8 sm:grid-cols-2">
                  <div>
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-silver-600">
                      Core Disciplines
                    </h3>
                    <ul className="mt-3 space-y-1.5 text-sm text-silver-200">
                      <li>Narrative &amp; Commercial Editing</li>
                      <li>Motion Graphics &amp; Title Design</li>
                      <li>Visual Effects &amp; Compositing</li>
                      <li>Color Grading &amp; Finishing</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-silver-600">
                      Software Expertise
                    </h3>
                    <ul className="mt-3 space-y-1.5 font-mono text-xs text-silver-300">
                      <li>Premiere Pro / Avid Media Composer</li>
                      <li>After Effects / Cinema 4D</li>
                      <li>DaVinci Resolve Studio</li>
                      <li>Nuke / Mocha Pro</li>
                    </ul>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="mt-9">
                  <Link
                    to="/studio"
                    className="inline-flex items-center gap-2 border border-silver-100/20 bg-void-900 px-6 py-3 text-[11px] font-mono uppercase tracking-[0.2em] text-silver-100 transition hover:border-titanium-400 hover:text-titanium-300"
                  >
                    Read Full Story
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="border-t hairline-border bg-void-900 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-titanium-400">
              Capabilities
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-silver-50 sm:text-4xl">
              End-to-end post-production under one roof.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <Reveal key={cap.title} delay={idx * 0.08}>
                  <div className="h-full border hairline-border bg-void-950 p-8 transition hover:border-titanium-400/40">
                    <Icon className="h-5 w-5 text-titanium-400" />
                    <h3 className="mt-6 font-display text-xl font-semibold text-silver-50">
                      {cap.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-silver-400">
                      {cap.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="gsap-section-reveal border-t hairline-border bg-void-950 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-silver-600">
            Trusted By Agencies &amp; Brands
          </p>
          <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {CLIENTS.map((client, idx) => (
              <motion.div
                key={client}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center justify-center border hairline-border bg-void-900 py-5 font-display text-xs font-semibold tracking-[0.2em] uppercase text-silver-400 transition-colors hover:border-titanium-400/40 hover:text-silver-100"
              >
                {client}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t hairline-border bg-void-950 py-24 lg:py-32">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-titanium-400">
              Now Booking Q1 / Q2
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-silver-50 sm:text-5xl text-balance">
              Have a script, rough cut, or campaign in mind?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-silver-400">
              Send over your treatment or timeline. We respond to all production
              inquiries within 24 hours.
            </p>
            <div className="mt-9">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-silver-50 px-7 py-3.5 text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-void-950 transition hover:bg-titanium-300"
              >
                Start a Project Brief
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <ShowreelModal isOpen={reelOpen} onClose={() => setReelOpen(false)} />
    </>
  );
}
