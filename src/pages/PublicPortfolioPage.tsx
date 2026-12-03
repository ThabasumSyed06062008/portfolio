import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { Copy, Loader2, Share2, ArrowLeft } from 'lucide-react';
import { PortfolioPreview } from '@/components/PortfolioPreview';
import { getPublicPortfolio, incrementViews } from '@/services/portfolios';
import { defaultTheme } from '@/types/portfolio';
import { emptyPortfolioData } from '@/types/portfolio';

export function PublicPortfolioPage() {
  const { slug } = useParams<{ slug: string }>();
  const [state, setState] = useState<'loading' | 'found' | 'missing'>('loading');
  const [result, setResult] = useState<Awaited<ReturnType<typeof getPublicPortfolio>>>(null);
  const incremented = useRef(false);

  useEffect(() => {
    if (!slug) return;
    getPublicPortfolio(slug)
      .then((r) => {
        if (r) {
          setResult(r);
          setState('found');
          if (!incremented.current) {
            incremented.current = true;
            incrementViews(slug);
          }
        } else {
          setState('missing');
        }
      })
      .catch(() => setState('missing'));
  }, [slug]);

  if (state === 'loading') {
    return <div className="flex min-h-screen items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-stone-400" /></div>;
  }

  if (state === 'missing' || !result) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
        <p className="font-display text-6xl font-bold text-stone-200">404</p>
        <h1 className="mt-4 text-xl font-bold text-stone-900">This portfolio doesn't exist</h1>
        <p className="mt-2 max-w-sm text-sm text-stone-500">The link may be mistyped, or the owner has unpublished it.</p>
        <Link to="/" className="btn-secondary mt-6"><ArrowLeft size={15} /> Back to PortfolioCraft</Link>
      </div>
    );
  }

  const publicUrl = window.location.href;

  return (
    <div className="min-h-screen bg-stone-100">
      <div className="no-print sticky top-0 z-40 flex items-center justify-between border-b border-stone-200 bg-white/90 px-4 py-2 backdrop-blur">
        <Link to="/" className="text-xs font-semibold text-stone-500 hover:text-stone-900">Made with PortfolioCraft</Link>
        <button
          type="button"
          onClick={() => {
            const shareData = { title: result.title, url: publicUrl };
            if (navigator.share) navigator.share(shareData).catch(() => {});
            else navigator.clipboard.writeText(publicUrl);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
        >
          <Share2 size={13} /> Share
        </button>
      </div>
      <div className="print-area py-6 sm:py-10">
        <PortfolioPreview
          data={result.data}
          theme={result.theme ?? defaultTheme}
          templateId={result.template}
          title={result.title}
          frameless
        />
      </div>
    </div>
  );
}

export function ShareCard({ url }: { url: string }) {
  return (
    <div className="card p-4">
      <p className="text-xs font-medium text-stone-500">Public link</p>
      <div className="mt-2 flex items-center gap-2">
        <input readOnly value={url} className="min-w-0 flex-1 rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-xs text-stone-700" />
        <button type="button" onClick={() => navigator.clipboard.writeText(url)} className="btn-ghost px-2" aria-label="Copy link"><Copy size={15} /></button>
      </div>
      <div className="mt-3 flex justify-center">
        <QRCodeSVG value={url} size={120} />
      </div>
    </div>
  );
}

export function TemplateGalleryPage() {
  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h1 className="font-display text-3xl font-bold text-stone-900">Template gallery</h1>
        <p className="mt-2 text-stone-600">Pick a starting point — you can switch any time without losing content.</p>
        <p className="mt-8 text-sm text-stone-500">Open the editor and choose the Design tab to apply any of these templates.</p>
        <Link to="/dashboard" className="btn-primary mt-6">Back to dashboard</Link>
      </div>
    </div>
  );
}
