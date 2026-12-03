import type { PortfolioData } from '@/types/portfolio';

export type Suggestion = {
  label: string;
  text: string;
  type: 'grammar' | 'writing' | 'about' | 'project';
};

const ACTION_VERBS = ['led', 'built', 'designed', 'improved', 'launched', 'delivered', 'organized', 'created', 'reduced', 'grew', 'shipped', 'mentored'];

function sentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function capitalizeSentences(text: string): string {
  return sentences(text)
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join(' ');
}

function fixSpacing(text: string): string {
  return text
    .replace(/([.!?])([A-Za-z])/g, '$1 $2')
    .replace(/ {2,}/g, ' ')
    .replace(/\s+([,.;:!?])/g, '$1');
}

export function checkGrammar(text: string): { fixed: string; notes: string[] } {
  const notes: string[] = [];
  let fixed = text.trim();

  if (fixed !== text.trim()) notes.push('Removed leading/trailing whitespace.');
  if (/ {2,}/.test(fixed) || /\s+[,.;:!?]/.test(fixed)) notes.push('Fixed spacing around punctuation.');
  if (/([.!?])([A-Za-z])/.test(fixed)) notes.push('Added missing spaces after periods.');

  const before = fixed;
  fixed = fixSpacing(fixed);
  fixed = capitalizeSentences(fixed);
  if (fixed !== before && notes.length === 0) notes.push('Capitalized sentence beginnings.');

  const firstPersonCount = (fixed.match(/\bI\b/g) ?? []).length;
  if (firstPersonCount > 6) notes.push(`Uses "I" ${firstPersonCount} times — consider varying sentence openings.`);
  if (sentences(fixed).some((s) => s.split(' ').length > 35)) notes.push('Some sentences are very long — consider splitting them.');
  if (fixed && !/[.!?]$/.test(fixed)) {
    fixed += '.';
    notes.push('Added a missing final period.');
  }
  return { fixed, notes };
}

export function writingSuggestions(field: 'about' | 'project' | 'experience', text: string): string[] {
  const out: string[] = [];
  const lower = text.toLowerCase();

  if (!text.trim()) return out;

  const weakStarts = ['i am', 'i was', 'my name', 'responsible for'];
  for (const w of weakStarts) {
    if (lower.includes(w)) {
      out.push(`Avoid "${w}" — start with an action or outcome instead (e.g. "Led a team that shipped…").`);
      break;
    }
  }

  const hasNumber = /\d/.test(text);
  if (!hasNumber) {
    out.push('Add concrete numbers or results (e.g. "reduced load time by 40%", "served 200 students").');
  }

  const startsWithVerb = ACTION_VERBS.some((v) => lower.trimStart().startsWith(v));
  if (field !== 'about' && !startsWithVerb) {
    out.push('Start each bullet with a strong action verb like "led", "built", or "improved".');
  }

  if (field === 'about' && text.trim().length < 120) {
    out.push('Your About section is brief — aim for 3–5 sentences covering who you are, what you do, and what you are looking for.');
  }

  const filler = ['very', 'really', 'basically', 'just', 'kind of', 'a lot of'];
  const found = filler.filter((f) => lower.includes(f));
  if (found.length) out.push(`Consider removing filler words: ${found.join(', ')}.`);

  return out;
}

export function generateAboutMe(data: PortfolioData): string {
  const name = data.fullName.trim() || 'I';
  const role = data.title.trim() || 'professional';
  const skills = data.skills.slice(0, 5);
  const topProject = data.projects[0];
  const exp = data.experience[0];
  const edu = data.education[0];

  const parts: string[] = [];
  parts.push(
    `I am a ${role}${exp ? ` with hands-on experience as a ${exp.role} at ${exp.company}` : ''}${
      skills.length ? `, working primarily with ${skills.join(', ')}` : ''
    }.`
  );

  if (topProject?.name) {
    parts.push(
      `Most recently, I ${topProject.description?.trim() || `built ${topProject.name}`}${
        topProject.tech ? ` using ${topProject.tech}` : ''
      }.`
    );
  }

  if (edu?.school) {
    parts.push(
      `I studied ${edu.field || edu.degree} at ${edu.school}${edu.end ? `, completing my studies in ${edu.end}` : ''}.`
    );
  }

  if (data.softSkills.length) {
    parts.push(`Colleagues describe me as ${data.softSkills.slice(0, 3).join(', ').replace(/, ([^,]*)$/, ' and $1')}.`);
  }

  parts.push(
    `I am always looking to take on new challenges and collaborate with teams that value curiosity and craft.`
  );

  const draft = parts.join(' ');
  return capitalizeSentences(fixSpacing(draft)).replace(/\bI am\b/g, (m, offset: number) =>
    offset === 0 && name !== 'I' ? `Hi, I'm ${name} — a ${role}` : m
  );
}

export function generateProjectDescription(name: string, tech: string, rawNotes: string): string {
  const base = rawNotes.trim() || `A project called ${name || 'this project'}`;
  const techPart = tech.trim() ? ` Built with ${tech}.` : '';
  const fixed = capitalizeSentences(fixSpacing(base));
  return `${fixed}${techPart}`.trim();
}

export function qualityScore(data: PortfolioData): {
  score: number;
  issues: string[];
  strengths: string[];
} {
  const issues: string[] = [];
  const strengths: string[] = [];

  const aboutGrammar = checkGrammar(data.about);
  if (aboutGrammar.notes.length) issues.push(...aboutGrammar.notes.map((n) => `About: ${n}`));
  if (data.about.length > 120) strengths.push('Your About section has good depth.');

  for (const p of data.projects) {
    if (p.description && p.description.length < 40) {
      issues.push(`Project "${p.name}" has a very short description — explain what it does and your role.`);
    }
    if (!p.link && !p.repo) {
      issues.push(`Project "${p.name}" has no link — add a live demo or repository.`);
    }
  }
  if (data.projects.length >= 2) strengths.push('You showcase multiple projects.');

  for (const e of data.experience) {
    if (e.description && !/\d/.test(e.description)) {
      issues.push(`Experience at "${e.company}" could include measurable results.`);
    }
  }
  if (data.experience.length) strengths.push('You list real work experience.');

  if (data.skills.length >= 5) strengths.push('Strong technical skills coverage.');
  else if (data.skills.length < 3) issues.push('List at least 3 technical skills.');

  if (data.social.github || data.social.linkedin) strengths.push('Professional links included.');
  else issues.push('Add a GitHub or LinkedIn profile link so visitors can connect with you.');

  const total = issues.length + strengths.length;
  return {
    score: total ? Math.round((strengths.length / total) * 100) : 50,
    issues,
    strengths,
  };
}

export function recommendTemplate(data: PortfolioData): { templateId: string; reason: string } {
  const skills = data.skills.map((s) => s.toLowerCase());
  const isDev = skills.some((s) =>
    ['javascript', 'typescript', 'python', 'java', 'react', 'node', 'sql', 'html', 'css', 'c++', 'go', 'rust', 'devops'].some((k) => s.includes(k))
  );
  const isDesign = skills.some((s) =>
    ['figma', 'ui', 'ux', 'illustration', 'photoshop', 'design', 'branding', 'sketch', 'motion'].some((k) => s.includes(k))
  );
  const student = /student|b\.?tech|undergraduate|freshman|sophomore/i.test(`${data.title} ${data.education.map((e) => e.degree).join(' ')}`);

  if (student) {
    return { templateId: 'student', reason: 'You listed student or recent-graduate details — this template puts education first.' };
  }
  if (isDesign) {
    return { templateId: 'creative', reason: 'Your skills are design-oriented — a bold, visual layout suits visual work best.' };
  }
  if (isDev) {
    return { templateId: 'developer', reason: 'Your skills are technical — this layout leads with projects and code.' };
  }
  if (data.experience.length >= 2) {
    return { templateId: 'dark-premium', reason: 'With multiple roles listed, a premium layout emphasizes seniority.' };
  }
  return { templateId: 'minimal', reason: 'A clean, professional default that works for any field.' };
}
