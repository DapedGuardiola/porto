import { heroPortrait } from '../assets';
import { profile, stats } from '../data';
import { ArrowIcon, MailIcon, PinIcon } from './Icons';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-[132px] pb-20 md:pt-[168px] md:pb-28">
      <div
        className="pointer-events-none absolute -right-40 -top-20 size-[720px] rounded-full opacity-60 blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(101,48,48,0.45) 0%, rgba(23,25,30,0) 70%)' }}
        aria-hidden="true"
      />
      <div className="section-shell relative grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <div className="reveal min-w-0">
          <p className="flex items-center gap-3 text-[0.72rem] uppercase tracking-[0.4em] text-mist">
            <span className="h-px w-10 bg-wine-bright" />
            Hi, I am
          </p>
          <h1 className="mt-5 font-display text-[clamp(2.8rem,6.4vw,5rem)] leading-[0.95] text-wine-bright">
            {profile.role}
          </h1>
          <p className="mt-5 text-sm tracking-[0.02em] text-white/85">{profile.name}</p>
          <p className="mt-3 max-w-[30rem] text-sm leading-relaxed text-mist">
            {profile.currentRole} at {profile.company}. {profile.headline}.
          </p>

          <div className="mt-8 flex items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="grid size-11 place-items-center rounded-full border border-white/12 text-mist transition-all duration-300 hover:-translate-y-1 hover:border-wine-bright hover:text-white"
              aria-label={`Email ${profile.email}`}
            >
              <MailIcon />
            </a>
            <span className="grid size-11 place-items-center rounded-full border border-white/12 text-mist" aria-hidden="true">
              <PinIcon />
            </span>
            <span className="ml-2 text-xs font-light text-slate">{profile.location}</span>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#contact" className="btn-primary">
              Hire Me
              <ArrowIcon />
            </a>
            <a href="#portfolio" className="btn-outline">
              View Portfolio
              <ArrowIcon />
            </a>
          </div>

          <dl className="mt-12 grid max-w-full grid-cols-3 divide-x divide-white/10 sm:mt-14 sm:max-w-[30rem]">
            {stats.map((stat) => (
              <div key={stat.label} className="min-w-0 px-3 first:pl-0 last:pr-0 sm:px-4">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-2xl text-white sm:text-3xl">
                  {stat.value}
                  <span className="text-wine-bright">{stat.suffix}</span>
                </dd>
                <dd className="mt-1 text-[0.56rem] uppercase leading-relaxed tracking-[0.12em] text-slate sm:text-[0.68rem] sm:tracking-[0.18em]">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="reveal relative mx-auto w-full max-w-[440px]">
          <div
            className="absolute inset-0 rounded-full opacity-70 blur-2xl"
            style={{ background: 'radial-gradient(circle, rgba(167,92,92,0.35) 0%, rgba(23,25,30,0) 68%)' }}
            aria-hidden="true"
          />
          <div className="relative mx-auto aspect-square max-h-[440px] w-full overflow-hidden rounded-full border border-white/10 bg-ink-soft">
            <img
              src={heroPortrait}
              alt={`Portrait of ${profile.name}`}
              className="size-full object-cover object-[center_30%]"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" aria-hidden="true" />
          </div>
          <span className="absolute bottom-[14.6%] right-[14.6%] flex translate-x-1/2 translate-y-1/2 items-center gap-2 rounded-full border border-white/15 bg-wine/90 px-4 py-2.5 text-[0.62rem] font-medium uppercase tracking-[0.28em] text-white shadow-[0_12px_32px_rgba(0,0,0,0.4)] backdrop-blur md:px-5">
            <span className="size-1.5 rounded-full bg-white/80" aria-hidden="true" />
            Intern
          </span>
        </div>
      </div>
    </section>
  );
}
