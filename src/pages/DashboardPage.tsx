import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Plus, Globe2, Loader2, MoreHorizontal, Pencil, Trash2, Eye, EyeOff, Copy, LogOut, Settings, TrendingUp,
} from 'lucide-react';
import { Logo } from '@/components/Navbar';
import { useAuth } from '@/context/AuthContext';
import { signOut } from '@/services/auth';
import { listPortfolios, deletePortfolio, updatePortfolio, createPortfolio } from '@/services/portfolios';
import { formatDate } from '@/utils/portfolio-utils';
import { getTemplateMeta } from '@/templates/registry';
import type { Portfolio } from '@/types/portfolio';

export function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    listPortfolios()
      .then(setPortfolios)
      .catch(() => setError('Could not load your portfolios. Please refresh.'))
      .finally(() => setLoading(false));
  }, []);

  async function handleCreate() {
    setCreating(true);
    try {
      const name = user?.user_metadata?.name ?? 'My';
      const created = await createPortfolio(`${name}'s Portfolio`);
      navigate(`/editor/${created.id}`);
    } catch {
      setError('Could not create a portfolio. Please try again.');
      setCreating(false);
    }
  }

  async function handleDelete(p: Portfolio) {
    if (!window.confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    await deletePortfolio(p.id);
    setPortfolios((list) => list.filter((x) => x.id !== p.id));
  }

  async function handleTogglePublish(p: Portfolio) {
    const updated = await updatePortfolio(p.id, { published: !p.published });
    setPortfolios((list) => list.map((x) => (x.id === p.id ? updated : x)));
  }

  const totalViews = portfolios.reduce((sum, p) => sum + p.views, 0);
  const publishedCount = portfolios.filter((p) => p.published).length;

  return (
    <div className="min-h-screen">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Logo to="/dashboard" />
          <div className="flex items-center gap-2">
            <Link to="/settings" className="btn-ghost px-2" aria-label="Settings"><Settings size={18} /></Link>
            <button type="button" onClick={() => signOut()} className="btn-ghost px-2" aria-label="Sign out"><LogOut size={18} /></button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-display text-2xl font-bold text-stone-900">
              Welcome back{user?.user_metadata?.name ? `, ${user.user_metadata.name}` : ''}
            </h1>
            <p className="mt-1 text-sm text-stone-500">Manage your portfolios and published sites.</p>
          </div>
          <button type="button" onClick={handleCreate} disabled={creating} className="btn-primary">
            {creating ? <Loader2 size={16} className="animate-spin" /> : <Plus size={16} />} Create New Portfolio
          </button>
        </div>

        {/* Stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="card p-5">
            <p className="text-xs font-medium uppercase tracking-wide text-stone-400">Portfolios</p>
            <p className="mt-1 text-2xl font-bold text-stone-900">{portfolios.length}</p>
          </div>
          <div className="card p-5">
            <p className="text-xs font-medium uppercase tracking-wide text-stone-400">Published</p>
            <p className="mt-1 text-2xl font-bold text-stone-900">{publishedCount}</p>
          </div>
          <div className="card p-5">
            <p className="flex items-center gap-1 text-xs font-medium uppercase tracking-wide text-stone-400"><TrendingUp size={12} /> Total views</p>
            <p className="mt-1 text-2xl font-bold text-stone-900">{totalViews}</p>
          </div>
        </div>

        {loading && (
          <div className="mt-12 flex justify-center"><Loader2 className="h-6 w-6 animate-spin text-stone-400" /></div>
        )}

        {error && (
          <p className="mt-8 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
        )}

        {!loading && !error && portfolios.length === 0 && (
          <div className="mt-10 rounded-2xl border-2 border-dashed border-stone-300 bg-white/50 p-12 text-center">
            <Plus size={32} className="mx-auto text-stone-300" />
            <h2 className="mt-4 font-semibold text-stone-900">Create your first portfolio</h2>
            <p className="mx-auto mt-1 max-w-sm text-sm text-stone-500">
              Pick a template, fill in your details, and publish — all in one sitting.
            </p>
            <button type="button" onClick={handleCreate} disabled={creating} className="btn-primary mt-6">
              {creating ? <Loader2 size={16} className="animate-spin" /> : <Plus size={16} />} Create New Portfolio
            </button>
          </div>
        )}

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {portfolios.map((p) => (
            <PortfolioCard
              key={p.id}
              portfolio={p}
              onEdit={() => navigate(`/editor/${p.id}`)}
              onDelete={() => handleDelete(p)}
              onTogglePublish={() => handleTogglePublish(p)}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

function PortfolioCard({
  portfolio,
  onEdit,
  onDelete,
  onTogglePublish,
}: {
  portfolio: Portfolio;
  onEdit: () => void;
  onDelete: () => void;
  onTogglePublish: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const template = getTemplateMeta(portfolio.template);
  const publicUrl = `${window.location.origin}/p/${portfolio.slug}`;

  return (
    <div className="card overflow-hidden transition-shadow hover:shadow-md">
      <div className={`flex h-28 items-end bg-gradient-to-br ${template.previewGradient} p-3`}>
        <span className={`rounded-md px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white ${template.previewElement}`}>
          {template.name}
        </span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate font-semibold text-stone-900">{portfolio.title}</h3>
            <p className="mt-0.5 text-xs text-stone-400">Updated {formatDate(portfolio.updatedAt)}</p>
          </div>
          <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${portfolio.published ? 'bg-green-100 text-green-800' : 'bg-stone-100 text-stone-500'}`}>
            {portfolio.published ? <Globe2 size={10} /> : <EyeOff size={10} />}
            {portfolio.published ? 'Live' : 'Draft'}
          </span>
        </div>

        <p className="mt-2 text-xs font-medium text-stone-500"><Eye size={11} className="mr-1 inline" />{portfolio.views} views</p>

        <div className="mt-4 flex items-center justify-between">
          <button type="button" onClick={onEdit} className="btn-secondary px-3 py-1.5 text-xs">
            <Pencil size={13} /> Edit
          </button>
          <div className="relative">
            <button type="button" onClick={() => setMenuOpen(!menuOpen)} className="btn-ghost px-2" aria-label="More actions">
              <MoreHorizontal size={16} />
            </button>
            {menuOpen && (
              <div className="absolute right-0 z-10 mt-1 w-44 overflow-hidden rounded-lg border border-stone-200 bg-white py-1 shadow-lg" onClick={() => setMenuOpen(false)}>
                {portfolio.published && (
                  <>
                    <a href={`/p/${portfolio.slug}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-3 py-2 text-xs text-stone-700 hover:bg-stone-50"><Globe2 size={13} /> View live</a>
                    <button type="button" onClick={() => navigator.clipboard.writeText(publicUrl)} className="flex w-full items-center gap-2 px-3 py-2 text-xs text-stone-700 hover:bg-stone-50"><Copy size={13} /> Copy link</button>
                  </>
                )}
                <button type="button" onClick={onTogglePublish} className="flex w-full items-center gap-2 px-3 py-2 text-xs text-stone-700 hover:bg-stone-50">
                  {portfolio.published ? <><EyeOff size={13} /> Unpublish</> : <><Globe2 size={13} /> Publish</>}
                </button>
                <button type="button" onClick={onDelete} className="flex w-full items-center gap-2 px-3 py-2 text-xs text-red-600 hover:bg-red-50"><Trash2 size={13} /> Delete</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
