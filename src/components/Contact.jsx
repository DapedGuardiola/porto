import { profile } from '../data';
import { MailIcon, PinIcon } from './Icons';
import PinnedSection from './PinnedSection';

export default function Contact() {
  return (
    <PinnedSection id="contact" className="border-t border-white/5" contentClassName="py-24 md:py-28">
      <div className="section-shell">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="section-label">More about me</p>
          <h2 className="section-title mt-4">Contact me</h2>
          <p className="mt-4 text-sm leading-relaxed text-mist">
            Have a project, an opening or a question? Reach me through email, or check where I am based and when I am
            available.
          </p>
        </div>

        <div className="reveal mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <a
            href={`mailto:${profile.email}`}
            className="surface-card flex items-start gap-4 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-wine-bright/40"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-full border border-wine-bright/30 bg-wine/15 text-wine-bright">
              <MailIcon />
            </span>
            <span className="min-w-0">
              <span className="block text-[0.62rem] uppercase tracking-[0.26em] text-slate">Email</span>
              <span className="mt-1 block break-words text-[0.82rem] text-white/85">{profile.email}</span>
            </span>
          </a>

          <div className="surface-card flex items-start gap-4 rounded-2xl p-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/10 text-mist">
              <PinIcon />
            </span>
            <span className="min-w-0">
              <span className="block text-[0.62rem] uppercase tracking-[0.26em] text-slate">Location</span>
              <span className="mt-1 block text-[0.82rem] text-white/85">{profile.location}</span>
            </span>
          </div>

          <div className="surface-card rounded-2xl p-5 sm:col-span-2 lg:col-span-1">
            <span className="block text-[0.62rem] uppercase tracking-[0.26em] text-slate">Availability</span>
            <p className="mt-2 text-[0.82rem] leading-relaxed text-white/85">
              Open to internships, freelance builds and collaborative product work. Usually replies within a day.
            </p>
          </div>
        </div>
      </div>
    </PinnedSection>
  );
}
