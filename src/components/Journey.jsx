import { education, experience } from '../data';

export default function Journey() {
  return (
    <section id="journey" className="border-t border-white/5 py-20 md:py-28">
      <div className="section-shell">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="section-label">The road so far</p>
          <h2 className="section-title mt-4">Journey</h2>
          <p className="mt-4 text-sm leading-relaxed text-mist">
            Internship, project-based learning and a national competition — the work behind the portfolio.
          </p>
        </div>

        <div className="mt-16 grid gap-14 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="reveal">
            <h3 className="text-[0.66rem] uppercase tracking-[0.3em] text-slate">Experience</h3>
            <ol className="mt-8 space-y-8 border-l border-white/10 pl-8">
              {experience.map((item) => (
                <li key={`${item.org}-${item.title}`} className="relative">
                  <span
                    className="absolute -left-[38px] top-2 size-2.5 rounded-full border-2 border-ink bg-wine-bright"
                    aria-hidden="true"
                  />
                  <p className="text-[0.68rem] uppercase tracking-[0.2em] text-slate">{item.period}</p>
                  <h4 className="mt-1.5 font-display text-lg text-white">{item.title}</h4>
                  <p className="text-[0.72rem] text-wine-bright">{item.org}</p>
                  <p className="mt-2 max-w-xl text-[0.82rem] leading-relaxed text-mist">{item.description}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="reveal">
            <h3 className="text-[0.66rem] uppercase tracking-[0.3em] text-slate">Education</h3>
            <div className="mt-8 space-y-6">
              {education.map((item) => (
                <div key={item.institution} className="surface-card rounded-2xl p-6">
                  <p className="text-[0.68rem] uppercase tracking-[0.2em] text-slate">{item.period}</p>
                  <h4 className="mt-2 font-display text-base text-white">{item.degree}</h4>
                  <p className="text-[0.72rem] text-wine-bright">{item.institution}</p>
                  <p className="mt-2 text-[0.8rem] leading-relaxed text-mist">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
