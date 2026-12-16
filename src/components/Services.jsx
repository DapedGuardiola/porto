import { services } from '../data';
import { ServiceIcon } from './Icons';
import PinnedSection from './PinnedSection';

export default function Services() {
  return (
    <PinnedSection id="services" className="border-t border-white/5" contentClassName="py-24 md:py-28">
      <div className="section-shell">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="section-label">What I do</p>
          <h2 className="section-title mt-4">Services</h2>
          <p className="mt-4 text-sm leading-relaxed text-mist">
            End-to-end delivery across interface, mobile client and service layer — the three layers most of my
            projects live in.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="surface-card reveal group relative overflow-hidden rounded-2xl p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-wine-bright/40"
              style={{ transitionDelay: `${index * 40}ms` }}
            >
              <div
                className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-wine/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden="true"
              />
              <div className="relative grid size-12 place-items-center rounded-full border border-wine-bright/30 bg-wine/15 text-wine-bright transition-colors duration-300 group-hover:text-white">
                <ServiceIcon name={service.icon} />
              </div>
              <h3 className="relative mt-6 font-display text-xl text-white">{service.title}</h3>
              <p className="relative mt-3 text-[0.83rem] leading-relaxed text-mist">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </PinnedSection>
  );
}
