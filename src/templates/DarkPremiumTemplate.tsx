import { Mail, Phone, MapPin, Globe, Linkedin, Award } from 'lucide-react';
import type { TemplateProps } from '@/templates/registry';

export function DarkPremiumTemplate({ data, theme, title }: TemplateProps) {
  const s = (id: string) => data.sections.includes(id);
  const gold = '#d4af6a';

  return (
    <div className="mx-auto max-w-3xl bg-zinc-950 px-6 py-16 text-zinc-300 sm:px-12" style={{ fontFamily: theme.font === 'sans' ? "'Sora', sans-serif" : undefined }}>
      <header className="mb-14 text-center">
        {data.photoUrl && (
          <img src={data.photoUrl} alt={data.fullName} className="mx-auto mb-6 h-24 w-24 rounded-full object-cover ring-2" style={{ boxShadow: `0 0 0 4px rgba(212,175,106,0.2)` }} />
        )}
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.4em]" style={{ color: gold }}>{data.title || 'Portfolio'}</p>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">{data.fullName || title}</h1>
        {data.tagline && <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-zinc-400">{data.tagline}</p>}
        <div className="mx-auto mt-8 h-px w-16" style={{ background: gold }} />
      </header>

      {s('about') && data.about && (
        <PremiumSection title="Profile">
          <p className="leading-relaxed text-zinc-400">{data.about}</p>
        </PremiumSection>
      )}

      {s('experience') && data.experience.length > 0 && (
        <PremiumSection title="Career">
          <div className="space-y-8">
            {data.experience.map((e) => (
              <div key={e.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white">{e.role}</h3>
                  <span className="text-xs text-zinc-500">{e.start} — {e.current ? 'Present' : e.end}</span>
                </div>
                <p className="mt-0.5 text-sm" style={{ color: gold }}>{e.company}</p>
                {e.description && <p className="mt-2 text-sm leading-relaxed text-zinc-400">{e.description}</p>}
              </div>
            ))}
          </div>
        </PremiumSection>
      )}

      {s('projects') && data.projects.length > 0 && (
        <PremiumSection title="Selected Work">
          <div className="space-y-6">
            {data.projects.map((p) => (
              <div key={p.id} className="border-l pl-5" style={{ borderColor: 'rgba(212,175,106,0.35)' }}>
                <h3 className="font-semibold text-white">{p.name}</h3>
                {p.description && <p className="mt-1 text-sm leading-relaxed text-zinc-400">{p.description}</p>}
                {p.tech && <p className="mt-2 text-[11px] uppercase tracking-widest text-zinc-500">{p.tech}</p>}
              </div>
            ))}
          </div>
        </PremiumSection>
      )}

      {s('skills') && (data.skills.length > 0 || data.softSkills.length > 0) && (
        <PremiumSection title="Expertise">
          <div className="flex flex-wrap gap-2">
            {data.skills.map((sk) => (
              <span key={sk} className="rounded-sm border border-zinc-700 px-3 py-1.5 text-xs text-zinc-300">{sk}</span>
            ))}
            {data.softSkills.map((sk) => (
              <span key={sk} className="px-1.5 py-1.5 text-xs italic text-zinc-500">{sk}</span>
            ))}
          </div>
        </PremiumSection>
      )}

      {(s('education') && data.education.length > 0) || (s('certifications') && data.certifications.length > 0) ? (
        <PremiumSection title="Credentials">
          {data.education.map((e) => (
            <div key={e.id} className="mb-4">
              <h3 className="text-sm font-semibold text-white">{e.degree}{e.field ? `, ${e.field}` : ''}</h3>
              <p className="text-xs text-zinc-500">{e.school} · {e.start} — {e.end}</p>
            </div>
          ))}
          {data.certifications.map((c) => (
            <div key={c.id} className="mb-3 flex items-start gap-2">
              <Award size={14} className="mt-0.5 shrink-0" style={{ color: gold }} />
              <div>
                <p className="text-sm font-medium text-zinc-200">{c.name}</p>
                <p className="text-xs text-zinc-500">{c.issuer} {c.year && `· ${c.year}`}</p>
              </div>
            </div>
          ))}
        </PremiumSection>
      ) : null}

      {s('contact') && (
        <footer className="mt-14 border-t border-zinc-800 pt-8">
          <p className="mb-5 text-center text-[11px] font-semibold uppercase tracking-[0.4em]" style={{ color: gold }}>Get in touch</p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            {data.email && <a href={`mailto:${data.email}`} className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-white"><Mail size={14} /> {data.email}</a>}
            {data.phone && <span className="inline-flex items-center gap-1.5 text-zinc-400"><Phone size={14} /> {data.phone}</span>}
            {data.location && <span className="inline-flex items-center gap-1.5 text-zinc-400"><MapPin size={14} /> {data.location}</span>}
            {data.social.linkedin && <a href={data.social.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white"><Linkedin size={14} /> LinkedIn</a>}
            {data.social.website && <a href={data.social.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white"><Globe size={14} /> Website</a>}
          </div>
        </footer>
      )}
    </div>
  );
}

function PremiumSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.35em] text-zinc-500">{title}</h2>
      {children}
    </section>
  );
}
