import { skillRings, skills } from '../data';

function Ring({ value, label, delay }) {
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const dash = (value / 100) * circumference;

  return (
    <div className="reveal flex flex-col items-center" style={{ transitionDelay: `${delay}ms` }}>
      <div className="relative size-[112px]">
        <svg viewBox="0 0 112 112" className="size-full -rotate-90" role="img" aria-label={`${label}: ${value}%`}>
          <circle cx="56" cy="56" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
          <circle
            cx="56"
            cy="56"
            r={radius}
            fill="none"
            stroke="var(--color-wine-bright)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={`${dash} ${circumference}`}
          />
        </svg>
        <span className="absolute inset-0 grid place-items-center text-sm font-medium text-white">{value}%</span>
      </div>
      <p className="mt-4 text-center text-[0.75rem] uppercase tracking-[0.16em] text-mist">{label}</p>
    </div>
  );
}

const groups = [
  { title: 'Programming', items: skills.programming },
  { title: 'Frameworks & Libraries', items: skills.frameworksLibraries },
  { title: 'Databases & Tools', items: skills.databasesTools },
  { title: 'Soft Skills', items: skills.softSkills },
];

export default function Skills() {
  return (
    <section id="skills" className="border-t border-white/5 py-20 md:py-28">
      <div className="section-shell">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="section-label">Toolbox</p>
          <h2 className="section-title mt-4">Skills</h2>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {skillRings.map((ring, index) => (
            <Ring key={ring.label} value={ring.value} label={ring.label} delay={index * 60} />
          ))}
        </div>

        <div className="mt-16 grid gap-x-10 gap-y-8 border-t border-white/8 pt-12 md:grid-cols-2">
          {groups.map((group) => (
            <div key={group.title} className="reveal">
              <h3 className="text-[0.66rem] uppercase tracking-[0.3em] text-slate">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[0.74rem] text-white/80 transition-colors duration-300 hover:border-wine-bright/50 hover:text-white"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
