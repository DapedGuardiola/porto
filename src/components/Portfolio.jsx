import { useEffect, useMemo, useRef, useState } from 'react';
import {
  agrowFrame,
  agrowOne,
  agrowThumb,
  agrowTwo,
  akresaThree,
  akresaThumb,
  akresaTwo,
  clearanceNew,
  clearanceOne,
  clearanceTwo,
  nextwatchMain,
  nextwatchOne,
  nextwatchTwo,
} from '../assets';
import { categories, projects } from '../data';
import { ArrowIcon, CloseIcon } from './Icons';
import useHorizontalPin from './useHorizontalPin';

const covers = {
  clearance: clearanceNew,
  agrow: agrowFrame,
  akresa: akresaThumb,
  nextwatch: nextwatchMain,
};

const galleries = {
  clearance: [clearanceNew, clearanceOne, clearanceTwo],
  agrow: [agrowFrame, agrowThumb, agrowOne, agrowTwo],
  akresa: [akresaTwo, akresaThree],
  nextwatch: [nextwatchMain, nextwatchOne, nextwatchTwo],
};

function ProjectCover({ project }) {
  const cover = covers[project.id];

  if (cover) {
    return (
      <img
        src={cover}
        alt={`${project.name} interface preview`}
        className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
        loading="lazy"
      />
    );
  }

  return (
    <div
      className="relative flex size-full flex-col items-center justify-center gap-3 overflow-hidden"
      style={{ background: 'linear-gradient(150deg, #24272f 0%, #1b1e24 52%, #35201f 100%)' }}
      aria-hidden="true"
    >
      <span
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
      />
      <span className="relative font-display text-[4.5rem] leading-none tracking-[0.12em] text-wine-bright/70">
        {project.name.slice(0, 2).toUpperCase()}
      </span>
      <span className="relative text-[0.58rem] uppercase tracking-[0.4em] text-mist/60">
        {project.category} case study
      </span>
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/85 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto border border-white/10 bg-ink-soft p-7 sm:rounded-3xl sm:p-10"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 grid size-10 place-items-center rounded-full border border-white/10 text-mist transition-colors hover:text-white"
          aria-label="Close project detail"
        >
          <CloseIcon />
        </button>

        <p className="section-label">{project.category}</p>
        <h3 id="project-modal-title" className="mt-3 font-display text-3xl text-white">
          {project.name}
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-mist">{project.summary}</p>

        {galleries[project.id] && (
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {galleries[project.id].map((image, index) => (
              <img
                key={image}
                src={image}
                alt={`${project.name} screen ${index + 1}`}
                className="w-full rounded-xl border border-white/10 object-cover"
                loading="lazy"
              />
            ))}
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 px-3 py-1 text-[0.7rem] text-white/75"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-8 border-t border-white/8 pt-6">
          <h4 className="text-[0.66rem] uppercase tracking-[0.3em] text-slate">Problem</h4>
          <p className="mt-2.5 text-[0.85rem] leading-relaxed text-white/80">{project.problem}</p>
        </div>

        <div className="mt-6">
          <h4 className="text-[0.66rem] uppercase tracking-[0.3em] text-slate">Solution</h4>
          <ul className="mt-2.5 space-y-2.5">
            {project.solution.map((item) => (
              <li key={item} className="flex gap-3 text-[0.85rem] leading-relaxed text-white/80">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-wine-bright" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const stageCount = useHorizontalPin(sectionRef, viewportRef, trackRef);

  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((project) => project.category === filter)),
    [filter]
  );

  return (
    <>
      <section id="portfolio" ref={sectionRef} className="portfolio-section relative border-t border-white/5">
        <div className="portfolio-pin sticky top-0 flex h-dvh flex-col overflow-hidden pb-6 pt-[88px] md:pb-8 md:pt-[108px]">
          <div className="section-shell shrink-0">
            <div className="reveal mx-auto max-w-2xl text-center">
              <p className="section-label">Selected work</p>
              <h2 className="section-title mt-3 text-[2rem] sm:mt-4 sm:text-[2.75rem] md:text-[3.25rem]">Portfolio</h2>
              <p className="mt-3 hidden text-sm leading-relaxed text-mist sm:block">
                Case studies from academic projects and the SINEC national essay competition.
              </p>
            </div>

            <div className="reveal mt-5 flex flex-wrap items-center justify-center gap-2 md:mt-6">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  className={`rounded-full border px-5 py-2 text-[0.76rem] transition-all duration-300 ${
                    filter === category
                      ? 'border-wine bg-wine text-white'
                      : 'border-white/12 text-mist hover:border-white/30 hover:text-white'
                  }`}
                  aria-pressed={filter === category}
                >
                  {category === 'All' ? 'All Projects' : category}
                </button>
              ))}
            </div>
          </div>

          <div
            ref={viewportRef}
            className="portfolio-viewport relative mt-6 flex min-h-0 flex-1 items-center overflow-hidden md:mt-8"
          >
            <div ref={trackRef} className="portfolio-track flex w-max shrink-0 items-start gap-5 will-change-transform md:gap-6">
              {visible.map((project) => (
                <article
                  key={project.id}
                  className="reveal group w-[78vw] shrink-0 sm:w-[330px] md:w-[360px] lg:w-[380px]"
                >
                  <button
                    type="button"
                    onClick={() => setActive(project)}
                    className="surface-card block w-full overflow-hidden rounded-2xl text-left transition-all duration-500 hover:-translate-y-1.5 hover:border-wine-bright/40"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <ProjectCover project={project} />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-soft/90 via-ink/10 to-transparent opacity-80"
                        aria-hidden="true"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 text-[0.62rem] uppercase tracking-[0.2em] text-white/80 backdrop-blur">
                        {project.category}
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-4 p-5 sm:p-6">
                      <div>
                        <h3 className="font-display text-lg text-white">{project.name}</h3>
                        <p className="mt-1.5 text-[0.72rem] text-slate">{project.tech.join(' · ')}</p>
                      </div>
                      <span className="mt-1 grid size-9 shrink-0 place-items-center rounded-full border border-white/12 text-mist transition-all duration-300 group-hover:border-wine-bright group-hover:text-white">
                        <ArrowIcon className="size-3.5" />
                      </span>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>

        {stageCount > 0 && (
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {Array.from({ length: stageCount }).map((_, index) => (
              <span
                key={index}
                className="snap-stage absolute left-0 h-px w-px"
                style={{ top: `calc(var(--portfolio-extra, 0px) * ${(index + 1) / stageCount})` }}
              />
            ))}
          </div>
        )}
      </section>

      {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
    </>
  );
}
