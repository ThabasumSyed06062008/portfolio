import { type PortfolioData } from '@/types/portfolio';

export function completeness(data: PortfolioData): {
  percent: number;
  missing: string[];
} {
  const checks: Array<[string, boolean]> = [
    ['Full name', Boolean(data.fullName.trim())],
    ['Professional title', Boolean(data.title.trim())],
    ['Profile photo', Boolean(data.photoUrl)],
    ['About section (2+ sentences)', (data.about.match(/[.!?]+/g)?.length ?? 0) >= 1 && data.about.trim().length > 80],
    ['Email address', /\S+@\S+\.\S+/.test(data.email)],
    ['Technical skills (3+)', data.skills.length >= 3],
    ['A project', data.projects.length >= 1],
    ['Education entry', data.education.length >= 1],
    ['Work or experience entry', data.experience.length >= 1],
    ['GitHub or LinkedIn link', Boolean(data.social.github || data.social.linkedin)],
  ];

  const passed = checks.filter(([, ok]) => ok).length;
  return {
    percent: Math.round((passed / checks.length) * 100),
    missing: checks.filter(([, ok]) => !ok).map(([label]) => label),
  };
}

export function slugifyName(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'portfolio'
  );
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
