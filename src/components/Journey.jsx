import { useRef } from 'react';
import { education, experience } from '../data';
import useJourneyProgress from './useJourneyProgress';

export default function Journey() {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const listRef = useRef(null);
  const stageCount = useJourneyProgress(sectionRef, viewportRef, listRef);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative border-t border-white/5"
      style={{ height: 'calc(100dvh + var(--journey-extra, 0px))' }}
    >
      <div className="sticky top-0 flex h-dvh flex-col overflow-hidden pb-6 pt-[88px] md:pb-12 md:pt-[104px]">
        <div className="section-shell flex min-h-0 w-full flex-1 flex-col">
          <div className="reveal shrink-0 text-center">
            <p className="section-label">The road so far</p>
            <h2 className="section-title mt-2 text-[2rem] sm:mt-3 sm:text-[2.75rem] md:text-[3.25rem]">Journey</h2>
            <p className="mx-auto mt-3 hidden max-w-2xl text-sm leading-relaxed text-mist sm:block">
              Internship, project-based learning and a national competition — the work behind the portfolio.
            </p>
          </div>

          <div className="mt-5 flex min-h-0 flex-1 flex-col gap-5 sm:mt-8 sm:gap-8 lg:mt-10 lg:grid lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
            <div className="reveal flex min-h-0 flex-1 flex-col lg:order-1">
              <div className="flex shrink-0 items-center justify-between gap-4">
                <h3 className="text-[0.66rem] uppercase tracking-[0.3em] text-slate">Experience</h3>
                <span className="text-[0.58rem] uppercase tracking-[0.2em] text-slate/70 lg:hidden">
                  scroll inside
                </span>
              </div>

              <div ref={viewportRef} className="relative mt-4 min-h-0 flex-1 overflow-hidden sm:mt-6">
                <ol ref={listRef} className="space-y-6 border-l border-white/10 pl-7 sm:space-y-8 sm:pl-8 will-change-transform">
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
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-ink to-transparent"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="reveal shrink-0 lg:order-2 lg:self-start">
              <h3 className="text-[0.66rem] uppercase tracking-[0.3em] text-slate">Education</h3>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:mt-5 sm:gap-4 lg:mt-8 lg:grid-cols-1 lg:gap-6">
                {education.map((item) => (
                  <div key={item.institution} className="surface-card rounded-xl p-3.5 sm:rounded-2xl sm:p-5 lg:p-6">
                    <p className="text-[0.58rem] uppercase tracking-[0.16em] text-slate sm:text-[0.68rem] sm:tracking-[0.2em]">
                      {item.period}
                    </p>
                    <h4 className="mt-1 font-display text-[0.82rem] leading-snug text-white sm:mt-2 sm:text-sm lg:text-base">
                      {item.degree}
                    </h4>
                    <p className="text-[0.64rem] leading-snug text-wine-bright sm:text-[0.72rem]">{item.institution}</p>
                    <p className="mt-1.5 hidden text-[0.7rem] leading-relaxed text-mist sm:block lg:mt-2 lg:text-[0.8rem]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {Array.from({ length: stageCount }).map((_, index) => (
          <span
            key={index}
            className="snap-stage absolute left-0 h-px w-px"
            style={{ top: `calc(var(--journey-extra, 0px) * ${(index + 1) / stageCount})` }}
          />
        ))}
      </div>
    </section>
  );
}
