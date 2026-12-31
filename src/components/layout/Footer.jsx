import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';

const FOOTER_NAV = [
  { to: '/', label: 'Home' },
  { to: '/work', label: 'Work' },
  { to: '/videos', label: 'Videos' },
  { to: '/posters', label: 'Posters' },
  { to: '/wallpapers', label: 'Wallpapers' },
  { to: '/motion-graphics', label: 'Motion Graphics' },
  { to: '/studio', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t hairline-border bg-void-950 pt-20 pb-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Large Creative Closing Statement */}
        <div className="border-b hairline-border pb-16">
          <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-titanium-400">
            End Credits — Deviser Visuals
          </p>
          <h2 className="mt-4 max-w-4xl font-display text-3xl font-bold leading-[1.05] tracking-tight text-silver-50 sm:text-5xl lg:text-6xl text-balance">
            Every frame is a{' '}
            <span className="font-serif italic font-normal text-silver-200">
              decision
            </span>
            . Let&rsquo;s cut something unforgettable.
          </h2>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 gap-12 py-14 md:grid-cols-12">
          {/* Brand Identity */}
          <div className="md:col-span-4">
            <p className="font-display text-lg font-bold tracking-[0.22em] uppercase text-silver-50">
              Deviser Visuals
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-silver-400">
              International creative production studio. Editorial, motion
              graphics, and visual storytelling for cinema and culture.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-silver-600">
              Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-6 font-mono text-[11px] uppercase tracking-[0.18em] text-silver-400">
              {FOOTER_NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-block transition-colors hover:text-titanium-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect: Instagram, YouTube, Email */}
          <div className="md:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-silver-600">
              Connect
            </p>
            <ul className="mt-4 space-y-3 font-mono text-[11px] uppercase tracking-[0.18em] text-silver-300">
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 transition-colors hover:text-titanium-300"
                >
                  Instagram
                  <ArrowUpRight className="h-3.5 w-3.5 text-silver-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-titanium-300" />
                </a>
              </li>
              <li>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 transition-colors hover:text-titanium-300"
                >
                  YouTube
                  <ArrowUpRight className="h-3.5 w-3.5 text-silver-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-titanium-300" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@deviservisuals.com"
                  className="group inline-flex items-center gap-1.5 transition-colors hover:text-titanium-300"
                >
                  hello@deviservisuals.com
                  <ArrowUpRight className="h-3.5 w-3.5 text-silver-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-titanium-300" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back-to-Top */}
        <div className="flex flex-col items-start justify-between gap-4 border-t hairline-border pt-8 sm:flex-row sm:items-center">
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-silver-600 space-y-1 sm:space-y-0 sm:flex sm:items-center sm:gap-6">
            <p>&copy; {new Date().getFullYear()} DEVISER VISUALS. ALL RIGHTS RESERVED.</p>
            <p className="hidden sm:block">24.00 FPS — REC.709 / ACEScct</p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2 border hairline-border bg-void-900 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-silver-300 transition hover:border-titanium-400 hover:text-titanium-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-titanium-400"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
