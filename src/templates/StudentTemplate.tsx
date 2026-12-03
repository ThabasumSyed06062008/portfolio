import { Mail, GraduationCap, ExternalLink, Heart } from 'lucide-react';
import type { TemplateProps } from '@/templates/registry';

export function StudentTemplate({ data, theme, title }: TemplateProps) {
  const s = (id: string) => data.sections.includes(id);

  return (
    <div className="mx-auto max-w-3xl bg-white px-6 py-12 sm:px-10" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <header className="mb-10 rounded-3xl p-8 text-white" style={{ background: theme.accent }}>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          {data.photoUrl && (
            <img src={data.photoUrl} alt={data.fullName} className="h-20 w-20 rounded-2xl object-cover ring-4 ring-white/30" />
          )}
          <div>
            <h1 className="text-3xl font-bold">{data.fullName || title}</h1>
            <p className="mt-1 text-white/85">{data.title || 'Student'}</p>
            {data.location && <p className="mt-1 text-xs text-white/70">{data.location}</p>}
          </div>
        </div>
        {data.tagline && <p className="mt-4 text-sm leading-relaxed text-white/90">{data.tagline}</p>}
      </header>

      {s('education') && data.education.length > 0 && (
        <StudentSection title="Education" icon={<GraduationCap size={16} />} accent={theme.accent}>
          <div className="space-y-4">
            {data.education.map((e) => (
              <div key={e.id} className="rounded-2xl border border-teal-100 bg-teal-50/50 p-4">
                <h3 className="font-semibold text-stone-900">{e.degree}{e.field ? `, ${e.field}` : ''}</h3>
                <p className="text-sm text-stone-600">{e.school}</p>
                <p className="mt-1 text-xs text-stone-400">{e.start} — {e.end}</p>
                {e.description && <p className="mt-2 text-sm text-stone-600">{e.description}</p>}
              </div>
            ))}
          </div>
        </StudentSection>
      )}

      {s('skills') && (data.skills.length > 0 || data.softSkills.length > 0) && (
        <StudentSection title="Skills" icon={<Heart size={16} />} accent={theme.accent}>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((sk) => (
              <span key={sk} className="rounded-full px-3 py-1.5 text-xs font-semibold text-white" style={{ background: theme.accent }}>{sk}</span>
            ))}
            {data.softSkills.map((sk) => (
              <span key={sk} className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs text-stone-600">{sk}</span>
            ))}
          </div>
        </StudentSection>
      )}

      {s('projects') && data.projects.length > 0 && (
        <StudentSection title="Projects" icon={<ExternalLink size={16} />} accent={theme.accent}>
          <div className="grid gap-4 sm:grid-cols-2">
            {data.projects.map((p) => (
              <div key={p.id} className="rounded-2xl border border-stone-200 p-5 transition-shadow hover:shadow-md">
                <h3 className="font-semibold text-stone-900">{p.name}</h3>
                {p.description && <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{p.description}</p>}
                {p.tech && <p className="mt-3 text-xs font-medium" style={{ color: theme.accent }}>{p.tech}</p>}
              </div>
            ))}
          </div>
        </StudentSection>
      )}

      {s('achievements') && data.achievements.length > 0 && (
        <StudentSection title="Achievements" icon={<Heart size={16} />} accent={theme.accent}>
          <div className="space-y-3">
            {data.achievements.map((a) => (
              <div key={a.id} className="rounded-xl bg-amber-50 p-4">
                <p className="font-semibold text-stone-900">{a.title}</p>
                {a.description && <p className="mt-0.5 text-sm text-stone-600">{a.description}</p>}
              </div>
            ))}
          </div>
        </StudentSection>
      )}

      {s('experience') && data.experience.length > 0 && (
        <StudentSection title="Experience" icon={<GraduationCap size={16} />} accent={theme.accent}>
          <div className="space-y-4">
            {data.experience.map((e) => (
              <div key={e.id}>
                <h3 className="font-semibold text-stone-900">{e.role} · {e.company}</h3>
                <p className="text-xs text-stone-400">{e.start} — {e.current ? 'Present' : e.end}</p>
                {e.description && <p className="mt-1 text-sm text-stone-600">{e.description}</p>}
              </div>
            ))}
          </div>
        </StudentSection>
      )}

      {s('about') && data.about && (
        <StudentSection title="About Me" icon={<Heart size={16} />} accent={theme.accent}>
          <p className="leading-relaxed text-stone-600">{data.about}</p>
        </StudentSection>
      )}

      {s('contact') && (
        <footer className="mt-10 rounded-2xl bg-stone-100 p-6 text-center">
          <p className="mb-3 font-semibold text-stone-900">Say hello!</p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
            {data.email && <a href={`mailto:${data.email}`} className="inline-flex items-center gap-1.5 text-stone-600 hover:text-stone-900"><Mail size={14} /> {data.email}</a>}
            {data.social.linkedin && <a href={data.social.linkedin} target="_blank" rel="noreferrer" className="text-stone-600 hover:text-stone-900">LinkedIn</a>}
            {data.social.github && <a href={data.social.github} target="_blank" rel="noreferrer" className="text-stone-600 hover:text-stone-900">GitHub</a>}
          </div>
        </footer>
      )}
    </div>
  );
}

function StudentSection({ title, icon, accent, children }: { title: string; icon: React.ReactNode; accent: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="mb-4 inline-flex items-center gap-2 text-lg font-bold" style={{ color: accent }}>
        {icon} {title}
      </h2>
      {children}
    </section>
  );
}
