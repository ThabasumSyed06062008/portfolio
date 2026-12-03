import { TemplateRenderer } from '@/templates/TemplateRenderer';
import { fontStack } from '@/templates/TemplateRenderer';
import type { PortfolioData, PortfolioTheme } from '@/types/portfolio';

export function PortfolioPreview({
  data,
  theme,
  templateId,
  title,
  scale = 'full',
  frameless = false,
}: {
  data: PortfolioData;
  theme: PortfolioTheme;
  templateId: string;
  title: string;
  scale?: 'full' | 'mobile';
  frameless?: boolean;
}) {
  const widthClass = scale === 'mobile' ? 'max-w-[420px]' : 'w-full';

  const body = (
    <div className={`${widthClass} mx-auto overflow-hidden rounded-xl ${frameless ? '' : 'shadow-lg ring-1 ring-stone-200'}`} style={{ fontFamily: fontStack(theme.font) }}>
      <TemplateRenderer
        templateId={templateId}
        data={data}
        theme={theme}
        title={title}
      />
    </div>
  );

  if (frameless) return body;

  return (
    <div className="min-h-full bg-stone-200/70 p-4 sm:p-8">
      {body}
    </div>
  );
}
