import { navLinks, profile } from '../data';
import { ArrowIcon, MailIcon, PinIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-ink-soft/60 py-12">
      <div className="section-shell">
        <div className="flex flex-col items-center gap-6">
          <a href="#home" className="flex items-center gap-2">
            <span className="font-display text-2xl tracking-[0.2em] text-white">DAVID</span>
            <span className="size-1.5 rounded-full bg-wine-bright" />
          </a>

          <nav className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-[0.78rem] text-mist transition-colors hover:text-white">
                {link.label}
              </a>
            ))}
            <a href="#journey" className="text-[0.78rem] text-mist transition-colors hover:text-white">
              Journey
            </a>
          </nav>

          <div className="flex flex-wrap items-center justify-center gap-6 text-[0.76rem] text-mist">
            <a href={`mailto:${profile.email}`} className="flex items-center gap-2 transition-colors hover:text-white">
              <MailIcon className="size-3.5" />
              {profile.email}
            </a>
            <span className="flex items-center gap-2">
              <PinIcon className="size-3.5" />
              {profile.location}
            </span>
            <a href="#contact" className="flex items-center gap-1.5 text-wine-bright transition-colors hover:text-white">
              Start a project
              <ArrowIcon className="size-3.5" />
            </a>
          </div>

          <div className="mt-4 w-full border-t border-white/8 pt-6 text-center">
            <p className="text-[0.7rem] text-slate">
              Designed &amp; built by {profile.name} — {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
