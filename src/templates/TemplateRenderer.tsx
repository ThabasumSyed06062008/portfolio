import type { TemplateProps } from '@/templates/registry';
import { MinimalTemplate } from '@/templates/MinimalTemplate';
import { DeveloperTemplate } from '@/templates/DeveloperTemplate';
import { CreativeTemplate } from '@/templates/CreativeTemplate';
import { DarkPremiumTemplate } from '@/templates/DarkPremiumTemplate';
import { StudentTemplate } from '@/templates/StudentTemplate';

const FONT_STACKS: Record<string, string> = {
  inter: "'Inter', sans-serif",
  sora: "'Sora', sans-serif",
  serif: "'Source Serif 4', Georgia, serif",
  grotesk: "'Space Grotesk', sans-serif",
  playfair: "'Playfair Display', Georgia, serif",
};

export const FONT_OPTIONS = [
  { id: 'inter', name: 'Inter (modern sans)' },
  { id: 'sora', name: 'Sora (geometric)' },
  { id: 'grotesk', name: 'Space Grotesk (technical)' },
  { id: 'serif', name: 'Source Serif (classic)' },
  { id: 'playfair', name: 'Playfair Display (editorial)' },
];

export function fontStack(id: string): string {
  return FONT_STACKS[id] ?? FONT_STACKS.inter;
}

export function TemplateRenderer({ templateId, ...props }: TemplateProps & { templateId: string }) {
  const themed = { ...props, theme: { ...props.theme } };
  const style = { fontFamily: fontStack(themed.theme.font) };

  switch (templateId) {
    case 'developer':
      return <DeveloperTemplate {...themed} />;
    case 'creative':
      return <CreativeTemplate {...themed} />;
    case 'dark-premium':
      return <DarkPremiumTemplate {...themed} />;
    case 'student':
      return <StudentTemplate {...themed} />;
    case 'minimal':
    default:
      return <MinimalTemplate {...themed} />;
  }
}
