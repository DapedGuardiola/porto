import { useState } from 'react';
import { profile } from '../data';
import { ArrowIcon, MailIcon, PinIcon } from './Icons';

const services = [
  'Web Development',
  'Mobile Development',
  'Backend & API',
  'Database Design',
  'UI Implementation',
  'Code Review',
];

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  service: services[0],
  timeline: '',
  details: '',
};

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [sent, setSent] = useState(false);

  const update = (field) => (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = `Project enquiry — ${form.service}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || '-'}`,
      `Service: ${form.service}`,
      `Timeline: ${form.timeline || '-'}`,
      '',
      form.details,
    ].join('\n');

    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setForm(emptyForm);
  };

  const inputClass =
    'w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-[0.82rem] text-white placeholder:text-slate transition-colors duration-300 focus:border-wine-bright/60 focus:bg-white/[0.05] focus:outline-none';

  return (
    <section id="contact" className="border-t border-white/5 py-20 md:py-28">
      <div className="section-shell">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="section-label">Say hello</p>
          <h2 className="section-title mt-4">Contact me</h2>
          <p className="mt-4 text-sm leading-relaxed text-mist">
            Have a project, an opening or a question? Send the details and I will reply with a plan.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="reveal space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="surface-card flex items-center gap-4 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-wine-bright/40"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full border border-wine-bright/30 bg-wine/15 text-wine-bright">
                <MailIcon />
              </span>
              <span>
                <span className="block text-[0.62rem] uppercase tracking-[0.26em] text-slate">Email</span>
                <span className="mt-1 block text-[0.82rem] text-white/85">{profile.email}</span>
              </span>
            </a>

            <div className="surface-card flex items-center gap-4 rounded-2xl p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/10 text-mist">
                <PinIcon />
              </span>
              <span>
                <span className="block text-[0.62rem] uppercase tracking-[0.26em] text-slate">Location</span>
                <span className="mt-1 block text-[0.82rem] text-white/85">{profile.location}</span>
              </span>
            </div>

            <div className="surface-card rounded-2xl p-5">
              <span className="block text-[0.62rem] uppercase tracking-[0.26em] text-slate">Availability</span>
              <p className="mt-2 text-[0.82rem] leading-relaxed text-white/85">
                Open to internships, freelance builds and collaborative product work. Usually replies within a day.
              </p>
            </div>
          </div>

          <form className="reveal surface-card rounded-2xl p-6 md:p-8" onSubmit={handleSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-[0.66rem] uppercase tracking-[0.22em] text-slate">
                  Name
                </label>
                <input id="name" name="name" className={inputClass} value={form.name} onChange={update('name')} placeholder="Your name" required />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-[0.66rem] uppercase tracking-[0.22em] text-slate">
                  Email
                </label>
                <input id="email" name="email" type="email" className={inputClass} value={form.email} onChange={update('email')} placeholder="you@example.com" required />
              </div>
              <div>
                <label htmlFor="phone" className="mb-2 block text-[0.66rem] uppercase tracking-[0.22em] text-slate">
                  Phone number
                </label>
                <input id="phone" name="phone" className={inputClass} value={form.phone} onChange={update('phone')} placeholder="Optional" />
              </div>
              <div>
                <label htmlFor="service" className="mb-2 block text-[0.66rem] uppercase tracking-[0.22em] text-slate">
                  Service of interest
                </label>
                <select id="service" name="service" className={inputClass} value={form.service} onChange={update('service')}>
                  {services.map((service) => (
                    <option key={service} value={service} className="bg-ink text-white">
                      {service}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="timeline" className="mb-2 block text-[0.66rem] uppercase tracking-[0.22em] text-slate">
                  Timeline
                </label>
                <input id="timeline" name="timeline" className={inputClass} value={form.timeline} onChange={update('timeline')} placeholder="e.g. 4 weeks, starting March" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="details" className="mb-2 block text-[0.66rem] uppercase tracking-[0.22em] text-slate">
                  Project details
                </label>
                <textarea id="details" name="details" rows="4" className={`${inputClass} resize-none`} value={form.details} onChange={update('details')} placeholder="What are you building?" required />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button type="submit" className="btn-primary">
                Send message
                <ArrowIcon />
              </button>
              {sent && (
                <p className="text-[0.75rem] text-wine-bright" role="status">
                  Your mail app should open with the message ready to send.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
