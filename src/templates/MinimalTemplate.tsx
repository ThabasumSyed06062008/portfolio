import { Mail, Phone, MapPin, Globe, Github, Linkedin, Twitter, ExternalLink } from 'lucide-react';
import type { TemplateProps } from '@/templates/registry';

export function MinimalTemplate({ data, theme, title }: TemplateProps) {
  const sections = data.sections;
  const s = (id: string) => sections.includes(id);

  return (
    <div className="mx-auto max-w-3xl bg-white px-6 py-12 sm:px-10" style={{ fontFamily: theme.font === 'serif' ? 'var(--font-serif, Georgia, serif)' : undefined }}>
      <header className="mb-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
        {data.photoUrl && (
          <img src={data.photoUrl} alt={data.fullName} className="h-24 w-24 rounded-full object-cover ring-4 ring-stone-100" />
        )}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-stone-900">{data.fullName || title}</h1>
          <p className="mt-1 text-lg font-medium" style={{ color: theme.accent }}>{data.title}</p>
          {data.tagline && <p className="mt-2 text-sm text-stone-500">{data.tagline}</p>}
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-stone-500">
            {data.email && <span className="inline-flex items-center gap-1"><Mail size={13} /> {data.email}</span>}
            {data.phone && <span className="inline-flex items-center gap-1"><Phone size={13} /> {data.phone}</span>}
            {data.location && <span className="inline-flex items-center gap-1"><MapPin size={13} /> {data.location}</span>}
          </div>
        </div>
      </header>

      {s('about') && data.about && (
        <Section title="About">
          <p className="leading-relaxed text-stone-600">{data.about}</p>
        </Section>
      )}

      {s('skills') && (data.skills.length > 0 || data.softSkills.length > 0) && (
        <Section title="Skills">
          <div className="flex flex-wrap gap-2">
            {data.skills.map((sk) => (
              <span key={sk} className="rounded-md bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700">{sk}</span>
            ))}
            {data.softSkills.map((sk) => (
              <span key={sk} className="rounded-md border border-stone-200 px-2.5 py-1 text-xs text-stone-500">{sk}</span>
            ))}
          </div>
        </Section>
      )}

      {s('experience') && data.experience.length > 0 && (
        <Section title="Experience">
          <div className="space-y-5">
            {data.experience.map((e) => (
              <div key={e.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-1">
                  <h3 className="font-semibold text-stone-900">{e.role}</h3>
                  <span className="text-xs text-stone-400">{e.start} — {e.current ? 'Present' : e.end}</span>
                </div>
                <p className="text-sm" style={{ color: theme.accent }}>{e.company}</p>
                {e.description && <p className="mt-1 text-sm text-stone-600">{e.description}</p>}
              </div>
            ))}
          </div>
        </Section>
      )}

      {s('projects') && data.projects.length > 0 && (
        <Section title="Projects">
          <div className="space-y-4">
            {data.projects.map((p) => (
              <div key={p.id} className="rounded-lg border border-stone-200 p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-stone-900">{p.name}</h3>
                  {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs" style={{ color: theme.accent }}><ExternalLink size={12} /> View</a>}
                </div>
                {p.description && <p className="mt-1 text-sm text-stone-600">{p.description}</p>}
                {p.tech && <p className="mt-2 text-xs text-stone-400">{p.tech}</p>}
              </div>
            ))}
          </div>
        </Section>
      )}

      {s('education') && data.education.length > 0 && (
        <Section title="Education">
          <div className="space-y-4">
            {data.education.map((e) => (
              <div key={e.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-1">
                  <h3 className="font-semibold text-stone-900">{e.school}</h3>
                  <span className="text-xs text-stone-400">{e.start} — {e.end}</span>
                </div>
                <p className="text-sm text-stone-600">{e.degree}{e.field ? `, ${e.field}` : ''}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {s('certifications') && data.certifications.length > 0 && (
        <Section title="Certifications">
          <ul className="space-y-1.5 text-sm text-stone-600">
            {data.certifications.map((c) => (
              <li key={c.id}>• {c.name} — {c.issuer} {c.year && `(${c.year})`}</li>
            ))}
          </ul>
        </Section>
      )}

      {s('achievements') && data.achievements.length > 0 && (
        <Section title="Achievements">
          <ul className="space-y-1.5 text-sm text-stone-600">
            {data.achievements.map((a) => (
              <li key={a.id}>• <span className="font-medium text-stone-800">{a.title}</span>{a.description && ` — ${a.description}`}</li>
            ))}
          </ul>
        </Section>
      )}

      {s('contact') && (
        <footer className="mt-10 border-t border-stone-200 pt-6 text-sm text-stone-500">
          <div className="flex flex-wrap items-center gap-4">
            {data.email && <a href={`mailto:${data.email}`} className="inline-flex items-center gap-1.5 hover:text-stone-900"><Mail size={14} /> Email</a>}
            {data.social.github && <a href={data.social.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-stone-900"><Github size={14} /> GitHub</a>}
            {data.social.linkedin && <a href={data.social.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-stone-900"><Linkedin size={14} /> LinkedIn</a>}
            {data.social.twitter && <a href={data.social.twitter} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-stone-900"><Twitter size={14} /> Twitter</a>}
            {data.social.website && <a href={data.social.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-stone-900"><Globe size={14} /> Website</a>}
          </div>
        </footer>
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-stone-400">{title}</h2>
      {children}
    </section>
  );
}
