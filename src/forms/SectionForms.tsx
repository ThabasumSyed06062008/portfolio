import { useState } from 'react';
import { Plus, Trash2, GripVertical, X } from 'lucide-react';
import { TextField, TextArea, TagInput } from '@/components/FormFields';
import { checkGrammar, generateProjectDescription, writingSuggestions } from '@/services/ai-assist';
import type {
  PortfolioData,
  Experience,
  Education,
  Project,
  Certification,
  Achievement,
} from '@/types/portfolio';

const uid = () => Math.random().toString(36).slice(2, 10);

function Accordion({ title, defaultOpen = false, children }: { title: string; defaultOpen?: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-xl border border-stone-200 bg-white">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-4 py-3 text-left"
      >
        <span className="text-sm font-semibold text-stone-800">{title}</span>
        <span className={`text-stone-400 transition-transform ${open ? 'rotate-180' : ''}`}>▾</span>
      </button>
      {open && <div className="border-t border-stone-100 px-4 py-4">{children}</div>}
    </div>
  );
}

function AIPanel({ text, onApply, kind }: { text: string; onApply: (t: string) => void; kind: 'about' | 'project' }) {
  const [open, setOpen] = useState(false);
  const notes = text ? writingSuggestions(kind, text) : [];
  const { fixed, notes: grammarNotes } = text ? checkGrammar(text) : { fixed: '', notes: [] };
  const canFix = fixed && fixed !== text.trim();

  if (!text.trim()) return null;

  return (
    <div className="mt-2">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="text-xs font-semibold text-teal-700 hover:text-teal-900"
      >
        ✦ Writing help {open ? '−' : '+'}
      </button>
      {open && (
        <div className="mt-2 rounded-lg border border-teal-200 bg-teal-50 p-3 text-xs">
          {grammarNotes.length === 0 && notes.length === 0 && (
            <p className="text-teal-900">Looks good — no issues spotted.</p>
          )}
          {grammarNotes.length > 0 && (
            <>
              <p className="font-semibold text-teal-900">Corrections found:</p>
              <ul className="mt-1 list-disc pl-4 text-teal-900">
                {grammarNotes.map((n, i) => <li key={i}>{n}</li>)}
              </ul>
              {canFix && (
                <button type="button" onClick={() => { onApply(fixed); setOpen(false); }} className="mt-2 rounded-md bg-teal-700 px-2.5 py-1 font-semibold text-white hover:bg-teal-800">
                  Apply corrections
                </button>
              )}
            </>
          )}
          {notes.map((n, i) => (
            <p key={i} className="mt-1.5 text-stone-600">• {n}</p>
          ))}
        </div>
      )}
    </div>
  );
}

export function AboutSectionForm({ data, onChange }: { data: PortfolioData; onChange: (d: Partial<PortfolioData>) => void }) {
  const [aboutDraft, setAboutDraft] = useState(data.about);

  return (
    <div className="space-y-4">
      <TextField id="fullName" label="Full name" value={data.fullName} onChange={(e) => onChange({ fullName: e.target.value })} placeholder="Ada Lovelace" />
      <TextField id="title" label="Professional title" value={data.title} onChange={(e) => onChange({ title: e.target.value })} placeholder="Frontend Developer" />
      <TextField id="tagline" label="Tagline (optional)" value={data.tagline} onChange={(e) => onChange({ tagline: e.target.value })} placeholder="One line that sums you up" />
      <div>
        <TextArea id="about" label="About me" value={aboutDraft} onChange={(e) => setAboutDraft(e.target.value)} />
        <AIPanel text={aboutDraft} kind="about" onApply={(t) => { setAboutDraft(t); onChange({ about: t }); }} />
        <button
          type="button"
          onClick={() => onChange({ about: aboutDraft })}
          className="mt-2 text-xs text-stone-500 hover:text-stone-800"
        >
          Save about text
        </button>
      </div>
      <TextField id="email" label="Email" type="email" value={data.email} onChange={(e) => onChange({ email: e.target.value })} placeholder="you@example.com" />
      <TextField id="phone" label="Phone (optional)" value={data.phone} onChange={(e) => onChange({ phone: e.target.value })} />
      <TextField id="location" label="Location" value={data.location} onChange={(e) => onChange({ location: e.target.value })} placeholder="City, Country" />
    </div>
  );
}

export function SkillsSectionForm({ data, onChange }: { data: PortfolioData; onChange: (d: Partial<PortfolioData>) => void }) {
  return (
    <div className="space-y-4">
      <TagInput label="Technical skills" tags={data.skills} onChange={(skills) => onChange({ skills })} placeholder="e.g. React, SQL" />
      <TagInput label="Soft skills" tags={data.softSkills} onChange={(softSkills) => onChange({ softSkills })} placeholder="e.g. Teamwork" />
    </div>
  );
}

export function ExperienceSectionForm({ data, onChange }: { data: PortfolioData; onChange: (d: Partial<PortfolioData>) => void }) {
  const update = (id: string, patch: Partial<Experience>) =>
    onChange({ experience: data.experience.map((e) => (e.id === id ? { ...e, ...patch } : e)) });

  return (
    <div className="space-y-3">
      {data.experience.map((exp, i) => (
        <Accordion key={exp.id} title={exp.role || `Experience ${i + 1}`}>
          <div className="space-y-3">
            <TextField id={`exp-role-${exp.id}`} label="Role" value={exp.role} onChange={(e) => update(exp.id, { role: e.target.value })} />
            <TextField id={`exp-co-${exp.id}`} label="Company" value={exp.company} onChange={(e) => update(exp.id, { company: e.target.value })} />
            <div className="grid grid-cols-2 gap-3">
              <TextField id={`exp-start-${exp.id}`} label="Start" type="month" value={exp.start} onChange={(e) => update(exp.id, { start: e.target.value })} />
              <TextField id={`exp-end-${exp.id}`} label="End" type="month" value={exp.end} disabled={exp.current} onChange={(e) => update(exp.id, { end: e.target.value })} />
            </div>
            <label className="flex items-center gap-2 text-sm text-stone-700">
              <input type="checkbox" checked={exp.current} onChange={(e) => update(exp.id, { current: e.target.checked })} className="rounded" />
              I currently work here
            </label>
            <TextArea id={`exp-desc-${exp.id}`} label="What did you do?" value={exp.description} onChange={(e) => update(exp.id, { description: e.target.value })} />
            <AIPanel text={exp.description} kind="experience" onApply={(t) => update(exp.id, { description: t })} />
            <button type="button" onClick={() => onChange({ experience: data.experience.filter((x) => x.id !== exp.id) })} className="btn-danger w-full">
              <Trash2 size={14} /> Remove
            </button>
          </div>
        </Accordion>
      ))}
      <button
        type="button"
        onClick={() => onChange({ experience: [...data.experience, { id: uid(), role: '', company: '', start: '', end: '', current: false, description: '' }] })}
        className="btn-secondary w-full"
      >
        <Plus size={16} /> Add experience
      </button>
    </div>
  );
}

export function EducationSectionForm({ data, onChange }: { data: PortfolioData; onChange: (d: Partial<PortfolioData>) => void }) {
  const update = (id: string, patch: Partial<Education>) =>
    onChange({ education: data.education.map((e) => (e.id === id ? { ...e, ...patch } : e)) });

  return (
    <div className="space-y-3">
      {data.education.map((ed, i) => (
        <Accordion key={ed.id} title={ed.school || `Education ${i + 1}`}>
          <div className="space-y-3">
            <TextField id={`edu-school-${ed.id}`} label="School / University" value={ed.school} onChange={(e) => update(ed.id, { school: e.target.value })} />
            <TextField id={`edu-degree-${ed.id}`} label="Degree" value={ed.degree} onChange={(e) => update(ed.id, { degree: e.target.value })} />
            <TextField id={`edu-field-${ed.id}`} label="Field of study" value={ed.field} onChange={(e) => update(ed.id, { field: e.target.value })} />
            <div className="grid grid-cols-2 gap-3">
              <TextField id={`edu-start-${ed.id}`} label="Start" type="month" value={ed.start} onChange={(e) => update(ed.id, { start: e.target.value })} />
              <TextField id={`edu-end-${ed.id}`} label="End" type="month" value={ed.end} onChange={(e) => update(ed.id, { end: e.target.value })} />
            </div>
            <TextArea id={`edu-desc-${ed.id}`} label="Notes (optional)" value={ed.description} onChange={(e) => update(ed.id, { description: e.target.value })} />
            <button type="button" onClick={() => onChange({ education: data.education.filter((x) => x.id !== ed.id) })} className="btn-danger w-full">
              <Trash2 size={14} /> Remove
            </button>
          </div>
        </Accordion>
      ))}
      <button
        type="button"
        onClick={() => onChange({ education: [...data.education, { id: uid(), school: '', degree: '', field: '', start: '', end: '', description: '' }] })}
        className="btn-secondary w-full"
      >
        <Plus size={16} /> Add education
      </button>
    </div>
  );
}

export function ProjectsSectionForm({ data, onChange }: { data: PortfolioData; onChange: (d: Partial<PortfolioData>) => void }) {
  const update = (id: string, patch: Partial<Project>) =>
    onChange({ projects: data.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)) });

  return (
    <div className="space-y-3">
      {data.projects.map((p, i) => (
        <Accordion key={p.id} title={p.name || `Project ${i + 1}`}>
          <div className="space-y-3">
            <TextField id={`proj-name-${p.id}`} label="Project name" value={p.name} onChange={(e) => update(p.id, { name: e.target.value })} />
            <TextArea id={`proj-desc-${p.id}`} label="Description / rough notes" value={p.description} onChange={(e) => update(p.id, { description: e.target.value })} hint="Bullet points are fine — the writing helper can polish them." />
            <AIPanel
              text={p.description}
              kind="project"
              onApply={(t) => update(p.id, { description: t })}
            />
            {p.name && (
              <button
                type="button"
                onClick={() => update(p.id, { description: generateProjectDescription(p.name, p.tech, p.description) })}
                className="text-xs font-semibold text-teal-700 hover:text-teal-900"
              >
                ✦ Draft a description from my notes
              </button>
            )}
            <TextField id={`proj-tech-${p.id}`} label="Technologies used" value={p.tech} onChange={(e) => update(p.id, { tech: e.target.value })} placeholder="React, Tailwind, Supabase" />
            <TextField id={`proj-link-${p.id}`} label="Live link (optional)" type="url" value={p.link} onChange={(e) => update(p.id, { link: e.target.value })} />
            <TextField id={`proj-repo-${p.id}`} label="Repository link (optional)" type="url" value={p.repo} onChange={(e) => update(p.id, { repo: e.target.value })} />
            <button type="button" onClick={() => onChange({ projects: data.projects.filter((x) => x.id !== p.id) })} className="btn-danger w-full">
              <Trash2 size={14} /> Remove
            </button>
          </div>
        </Accordion>
      ))}
      <button
        type="button"
        onClick={() => onChange({ projects: [...data.projects, { id: uid(), name: '', description: '', tech: '', link: '', repo: '' }] })}
        className="btn-secondary w-full"
      >
        <Plus size={16} /> Add project
      </button>
    </div>
  );
}

export function CertificationsSectionForm({ data, onChange }: { data: PortfolioData; onChange: (d: Partial<PortfolioData>) => void }) {
  const update = (id: string, patch: Partial<Certification>) =>
    onChange({ certifications: data.certifications.map((c) => (c.id === id ? { ...c, ...patch } : c)) });

  return (
    <div className="space-y-3">
      {data.certifications.map((c, i) => (
        <Accordion key={c.id} title={c.name || `Certification ${i + 1}`}>
          <div className="space-y-3">
            <TextField id={`cert-name-${c.id}`} label="Certification name" value={c.name} onChange={(e) => update(c.id, { name: e.target.value })} />
            <TextField id={`cert-issuer-${c.id}`} label="Issuer" value={c.issuer} onChange={(e) => update(c.id, { issuer: e.target.value })} />
            <TextField id={`cert-year-${c.id}`} label="Year" value={c.year} onChange={(e) => update(c.id, { year: e.target.value })} />
            <TextField id={`cert-link-${c.id}`} label="Credential link (optional)" type="url" value={c.link} onChange={(e) => update(c.id, { link: e.target.value })} />
            <button type="button" onClick={() => onChange({ certifications: data.certifications.filter((x) => x.id !== c.id) })} className="btn-danger w-full">
              <Trash2 size={14} /> Remove
            </button>
          </div>
        </Accordion>
      ))}
      <button
        type="button"
        onClick={() => onChange({ certifications: [...data.certifications, { id: uid(), name: '', issuer: '', year: '', link: '' }] })}
        className="btn-secondary w-full"
      >
        <Plus size={16} /> Add certification
      </button>
    </div>
  );
}

export function AchievementsSectionForm({ data, onChange }: { data: PortfolioData; onChange: (d: Partial<PortfolioData>) => void }) {
  const update = (id: string, patch: Partial<Achievement>) =>
    onChange({ achievements: data.achievements.map((a) => (a.id === id ? { ...a, ...patch } : a)) });

  return (
    <div className="space-y-3">
      {data.achievements.map((a, i) => (
        <Accordion key={a.id} title={a.title || `Achievement ${i + 1}`}>
          <div className="space-y-3">
            <TextField id={`ach-title-${a.id}`} label="Title" value={a.title} onChange={(e) => update(a.id, { title: e.target.value })} />
            <TextArea id={`ach-desc-${a.id}`} label="Details" value={a.description} onChange={(e) => update(a.id, { description: e.target.value })} />
            <button type="button" onClick={() => onChange({ achievements: data.achievements.filter((x) => x.id !== a.id) })} className="btn-danger w-full">
              <Trash2 size={14} /> Remove
            </button>
          </div>
        </Accordion>
      ))}
      <button
        type="button"
        onClick={() => onChange({ achievements: [...data.achievements, { id: uid(), title: '', description: '' }] })}
        className="btn-secondary w-full"
      >
        <Plus size={16} /> Add achievement
      </button>
    </div>
  );
}

export function LinksSectionForm({ data, onChange }: { data: PortfolioData; onChange: (d: Partial<PortfolioData>) => void }) {
  const social = data.social;
  const update = (patch: Partial<PortfolioData['social']>) => onChange({ social: { ...social, ...patch } });

  return (
    <div className="space-y-4">
      <TextField id="soc-github" label="GitHub" type="url" value={social.github} onChange={(e) => update({ github: e.target.value })} placeholder="https://github.com/you" />
      <TextField id="soc-linkedin" label="LinkedIn" type="url" value={social.linkedin} onChange={(e) => update({ linkedin: e.target.value })} placeholder="https://linkedin.com/in/you" />
      <TextField id="soc-twitter" label="Twitter / X (optional)" type="url" value={social.twitter} onChange={(e) => update({ twitter: e.target.value })} />
      <TextField id="soc-web" label="Personal website (optional)" type="url" value={social.website} onChange={(e) => update({ website: e.target.value })} />
    </div>
  );
}

export function SectionsForm({
  data,
  onChange,
}: {
  data: PortfolioData;
  onChange: (d: Partial<PortfolioData>) => void;
}) {
  const SECTION_LABELS: Record<string, string> = {
    about: 'About',
    skills: 'Skills',
    experience: 'Experience',
    projects: 'Projects',
    education: 'Education',
    certifications: 'Certifications',
    achievements: 'Achievements',
    contact: 'Contact',
  };

  const visible = data.sections;
  const hidden = Object.keys(SECTION_LABELS).filter((k) => !visible.includes(k));

  const move = (id: string, dir: -1 | 1) => {
    const idx = visible.indexOf(id);
    const next = [...visible];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange({ sections: next });
  };

  return (
    <div className="space-y-2">
      {visible.map((id, i) => (
        <div key={id} className="flex items-center justify-between rounded-lg border border-stone-200 bg-white px-3 py-2.5">
          <span className="flex items-center gap-2 text-sm font-medium text-stone-700">
            <GripVertical size={14} className="text-stone-300" />
            {SECTION_LABELS[id] ?? id}
          </span>
          <span className="flex items-center gap-1">
            <button type="button" aria-label={`Move ${id} up`} onClick={() => move(id, -1)} className="rounded p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-700" disabled={i === 0}>↑</button>
            <button type="button" aria-label={`Move ${id} down`} onClick={() => move(id, 1)} className="rounded p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-700" disabled={i === visible.length - 1}>↓</button>
            <button type="button" aria-label={`Hide ${id}`} onClick={() => onChange({ sections: visible.filter((s) => s !== id) })} className="rounded p-1 text-stone-400 hover:bg-red-50 hover:text-red-600">
              <X size={14} />
            </button>
          </span>
        </div>
      ))}
      {hidden.length > 0 && (
        <div className="pt-2">
          <p className="mb-2 text-xs font-medium text-stone-500">Hidden sections — tap to show:</p>
          <div className="flex flex-wrap gap-2">
            {hidden.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => onChange({ sections: [...visible, id] })}
                className="inline-flex items-center gap-1 rounded-full border border-dashed border-stone-300 px-3 py-1 text-xs text-stone-500 hover:border-stone-500 hover:text-stone-800"
              >
                <Plus size={12} /> {SECTION_LABELS[id]}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
