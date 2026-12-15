import { portraitBw } from '../assets';
import { profile } from '../data';
import { ArrowIcon } from './Icons';

const facts = [
  { label: 'Based in', value: profile.location },
  { label: 'Currently', value: `${profile.currentRole} · ${profile.company}` },
  { label: 'Studying', value: 'Business Information Systems, State Polytechnic of Malang' },
  { label: 'Languages', value: profile.languages.join(' · ') },
];

export default function About() {
  return (
    <section id="about" className="relative border-t border-white/5 py-20 md:py-28">
      <div className="section-shell">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="section-label">Get to know me</p>
          <h2 className="section-title mt-4">About Me</h2>
          <p className="mt-4 text-sm leading-relaxed text-mist">
            Engineer by training, product-minded by habit — I like shipping features that people actually use every
            day.
          </p>
        </div>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="reveal relative mx-auto w-full max-w-[360px]">
            <div
              className="absolute -inset-4 rounded-[999px_999px_32px_32px] border border-white/8"
              aria-hidden="true"
            />
            <div className="arch-mask relative overflow-hidden border border-white/10">
              <img
                src={portraitBw}
                alt={`${profile.name} in black and white`}
                className="h-[460px] w-full object-cover object-top grayscale"
                loading="lazy"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="reveal">
            <p className="text-[0.95rem] leading-relaxed text-mist">{profile.about}</p>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-mist">{profile.summary}</p>

            <dl className="mt-9 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[0.62rem] uppercase tracking-[0.28em] text-slate">{fact.label}</dt>
                  <dd className="mt-1.5 text-[0.82rem] leading-relaxed text-white/85">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <a href="#contact" className="btn-primary mt-10">
              Let&rsquo;s work together
              <ArrowIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
