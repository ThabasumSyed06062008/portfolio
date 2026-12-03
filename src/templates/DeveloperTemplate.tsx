import { Mail, Github, Linkedin, ExternalLink, MapPin, Terminal } from 'lucide-react';
import type { TemplateProps } from '@/templates/registry';

export function DeveloperTemplate({ data, theme, title }: TemplateProps) {
  const s = (id: string) => data.sections.includes(id);

  return (
    <div className="mx-auto max-w-4xl bg-slate-950 px-6 py-12 text-slate-200 sm:px-10" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
      <header className="mb-10 border-b border-slate-800 pb-8">
        <p className="mb-2 text-xs text-slate-500">$ whoami</p>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          {data.photoUrl && (
            <img src={data.photoUrl} alt={data.fullName} className="h-20 w-20 rounded-lg object-cover ring-2 ring-slate-700" />
          )}
          <div>
            <h1 className="text-3xl font-bold text-white">{data.fullName || title}</h1>
            <p className="mt-1 text-base" style={{ color: theme.accent }}>{data.title}</p>
            {data.location && <p className="mt-2 inline-flex items-center gap-1 text-xs text-slate-400"><MapPin size={12} /> {data.location}</p>}
          </div>
        </div>
        {data.tagline && <p className="mt-4 text-sm leading-relaxed text-slate-400">// {data.tagline}</p>}
      </header>

      {s('skills') && data.skills.length > 0 && (
        <Block title="skills.json">
          <div className="flex flex-wrap gap-2">
            {data.skills.map((sk) => (
              <span key={sk} className="rounded border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs text-slate-300">{sk}</span>
            ))}
          </div>
          {data.softSkills.length > 0 && (
            <p className="mt-3 text-xs text-slate-500">soft: {data.softSkills.join(' · ')}</p>
          )}
        </Block>
      )}

      {s('projects') && data.projects.length > 0 && (
        <Block title="projects/">
          <div className="grid gap-4 sm:grid-cols-2">
            {data.projects.map((p) => (
              <div key={p.id} className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 transition-colors hover:border-slate-600">
                <div className="flex items-center gap-2">
                  <Terminal size={14} style={{ color: theme.accent }} />
                  <h3 className="font-semibold text-white">{p.name}</h3>
                </div>
                {p.description && <p className="mt-2 text-xs leading-relaxed text-slate-400">{p.description}</p>}
                {p.tech && <p className="mt-3 text-[11px] text-slate-500">[{p.tech}]</p>}
                <div className="mt-3 flex gap-3 text-xs">
                  {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-white" style={{ color: theme.accent }}><ExternalLink size={11} /> demo</a>}
                  {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-slate-400 hover:text-white"><Github size={11} /> source</a>}
                </div>
              </div>
            ))}
          </div>
        </Block>
      )}

      {s('experience') && data.experience.length > 0 && (
        <Block title="work-history">
          <div className="space-y-5 border-l border-slate-800 pl-5">
            {data.experience.map((e) => (
              <div key={e.id} className="relative">
                <span className="absolute -left-[26px] top-1.5 h-2 w-2 rounded-full" style={{ background: theme.accent }} />
                <h3 className="font-semibold text-white">{e.role} <span className="font-normal text-slate-400">@ {e.company}</span></h3>
                <p className="text-xs text-slate-500">{e.start} — {e.current ? 'Present' : e.end}</p>
                {e.description && <p className="mt-1 text-sm text-slate-400">{e.description}</p>}
              </div>
            ))}
          </div>
        </Block>
      )}

      {s('education') && data.education.length > 0 && (
        <Block title="education">
          <div className="space-y-3">
            {data.education.map((e) => (
              <div key={e.id}>
                <h3 className="text-sm font-semibold text-white">{e.degree}{e.field ? `, ${e.field}` : ''}</h3>
                <p className="text-xs text-slate-400">{e.school} · {e.start} — {e.end}</p>
              </div>
            ))}
          </div>
        </Block>
      )}

      {s('contact') && (
        <footer className="mt-10 border-t border-slate-800 pt-6">
          <p className="mb-3 text-xs text-slate-500">$ contact --list</p>
          <div className="flex flex-wrap gap-4 text-sm">
            {data.email && <a href={`mailto:${data.email}`} className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"><Mail size={14} /> email</a>}
            {data.social.github && <a href={data.social.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"><Github size={14} /> github</a>}
            {data.social.linkedin && <a href={data.social.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"><Linkedin size={14} /> linkedin</a>}
          </div>
        </footer>
      )}
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">{title}</h2>
      {children}
    </section>
  );
}
