import { Mail, Globe, ArrowUpRight } from 'lucide-react';
import type { TemplateProps } from '@/templates/registry';

export function CreativeTemplate({ data, theme, title }: TemplateProps) {
  const s = (id: string) => data.sections.includes(id);

  return (
    <div className="mx-auto max-w-4xl bg-orange-50 px-6 py-12 sm:px-10" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
      <header className="mb-12 text-center">
        {data.photoUrl && (
          <img src={data.photoUrl} alt={data.fullName} className="mx-auto mb-6 h-28 w-28 rounded-full object-cover shadow-lg" />
        )}
        <h1 className="text-5xl font-bold leading-tight text-stone-900">{data.fullName || title}</h1>
        <p className="mt-3 text-lg font-medium uppercase tracking-[0.2em]" style={{ color: theme.accent }}>{data.title}</p>
        {data.tagline && <p className="mx-auto mt-4 max-w-xl font-sans text-sm leading-relaxed text-stone-600">{data.tagline}</p>}
      </header>

      {s('projects') && data.projects.length > 0 && (
        <section className="mb-12">
          <h2 className="mb-6 text-center text-xs font-bold uppercase tracking-[0.3em] text-stone-400">Selected Work</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {data.projects.map((p, i) => (
              <div key={p.id} className={`group rounded-2xl bg-white p-6 shadow-sm transition-shadow hover:shadow-lg ${i % 3 === 0 ? 'sm:col-span-2' : ''}`}>
                <h3 className="text-xl font-bold text-stone-900">{p.name}</h3>
                {p.description && <p className="mt-2 font-sans text-sm leading-relaxed text-stone-600">{p.description}</p>}
                {p.tech && <p className="mt-3 font-sans text-xs uppercase tracking-wider text-stone-400">{p.tech}</p>}
                {p.link && (
                  <a href={p.link} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1 font-sans text-sm font-semibold hover:underline" style={{ color: theme.accent }}>
                    View project <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {s('about') && data.about && (
        <section className="mb-12 rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-stone-400">About</h2>
          <p className="font-sans leading-relaxed text-stone-700">{data.about}</p>
        </section>
      )}

      {s('skills') && (data.skills.length > 0 || data.softSkills.length > 0) && (
        <section className="mb-12">
          <h2 className="mb-6 text-center text-xs font-bold uppercase tracking-[0.3em] text-stone-400">What I Do</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[...data.skills, ...data.softSkills].map((sk) => (
              <span key={sk} className="rounded-full border-2 px-4 py-1.5 font-sans text-sm font-medium" style={{ borderColor: theme.accent, color: theme.accent }}>{sk}</span>
            ))}
          </div>
        </section>
      )}

      {s('experience') && data.experience.length > 0 && (
        <section className="mb-12">
          <h2 className="mb-6 text-center text-xs font-bold uppercase tracking-[0.3em] text-stone-400">Experience</h2>
          <div className="space-y-6">
            {data.experience.map((e) => (
              <div key={e.id} className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-stone-900">{e.role}</h3>
                  <span className="font-sans text-xs text-stone-400">{e.start} — {e.current ? 'Present' : e.end}</span>
                </div>
                <p className="font-sans text-sm font-semibold" style={{ color: theme.accent }}>{e.company}</p>
                {e.description && <p className="mt-2 font-sans text-sm text-stone-600">{e.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {s('contact') && (
        <footer className="border-t-2 border-stone-900 pt-8 text-center">
          <h2 className="mb-4 text-2xl font-bold text-stone-900">Let's work together</h2>
          <div className="flex flex-wrap items-center justify-center gap-5 font-sans text-sm">
            {data.email && <a href={`mailto:${data.email}`} className="inline-flex items-center gap-1.5 text-stone-700 hover:text-stone-900"><Mail size={14} /> {data.email}</a>}
            {data.social.website && <a href={data.social.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-stone-700 hover:text-stone-900"><Globe size={14} /> Website</a>}
          </div>
        </footer>
      )}
    </div>
  );
}
