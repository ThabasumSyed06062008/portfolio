import {
  type PortfolioData,
  type PortfolioTheme,
} from '@/types/portfolio';

export type TemplateProps = {
  data: PortfolioData;
  theme: PortfolioTheme;
  title: string;
};

export type TemplateMeta = {
  id: string;
  name: string;
  description: string;
  bestFor: string;
  previewGradient: string;
  previewElement: string;
};

export const TEMPLATES: TemplateMeta[] = [
  {
    id: 'minimal',
    name: 'Minimal Professional',
    description:
      'A clean, single-column layout that lets your experience speak for itself. Ideal for corporate roles.',
    bestFor: 'Corporate & business roles',
    previewGradient: 'from-stone-100 to-stone-200',
    previewElement: 'bg-stone-800',
  },
  {
    id: 'developer',
    name: 'Developer Portfolio',
    description:
      'Monospace accents, project-first ordering, and a technical grid built to show off your code.',
    bestFor: 'Software engineers & devs',
    previewGradient: 'from-slate-100 to-slate-200',
    previewElement: 'bg-slate-800',
  },
  {
    id: 'creative',
    name: 'Creative Portfolio',
    description:
      'A bold, editorial layout with oversized type and a warm palette for standing out visually.',
    bestFor: 'Designers & artists',
    previewGradient: 'from-amber-100 to-orange-200',
    previewElement: 'bg-orange-800',
  },
  {
    id: 'dark-premium',
    name: 'Dark Premium',
    description:
      'A dramatic dark theme with gold accents and generous whitespace. High-impact and memorable.',
    bestFor: 'Consultants & executives',
    previewGradient: 'from-zinc-800 to-zinc-900',
    previewElement: 'bg-amber-400',
  },
  {
    id: 'student',
    name: 'Student Portfolio',
    description:
      'Friendly and approachable, with education front and center and room for coursework and first projects.',
    bestFor: 'Students & new grads',
    previewGradient: 'from-teal-100 to-cyan-200',
    previewElement: 'bg-teal-700',
  },
];

export function getTemplateMeta(id: string): TemplateMeta {
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
}
