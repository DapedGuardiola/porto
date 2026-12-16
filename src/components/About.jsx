import { profile } from '../data';
import { ArrowIcon } from './Icons';
import PinnedSection from './PinnedSection';

const facts = [
  { label: 'Based in', value: profile.location },
  { label: 'Currently', value: `${profile.currentRole} · ${profile.company}` },
  { label: 'Studying', value: 'Business Information Systems, State Polytechnic of Malang' },
  { label: 'Languages', value: profile.languages.join(' · ') },
];

export default function About() {
  return (
    <PinnedSection id="about" className="border-t border-white/5" contentClassName="py-24 md:py-28">
      <div className="section-shell">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="section-label">Get to know me</p>
          <h2 className="section-title mt-4">About Me</h2>
          <p className="mt-4 text-sm leading-relaxed text-mist">
            Engineer by training, product-minded by habit — I like shipping features that people actually use every
            day.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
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
    </PinnedSection>
  );
}
