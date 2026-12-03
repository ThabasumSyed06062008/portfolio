import { supabase, type PortfolioRow } from '@/lib/supabase';
import {
  type Portfolio,
  type PortfolioData,
  type PortfolioTheme,
  emptyPortfolioData,
  defaultTheme,
} from '@/types/portfolio';

function rowToPortfolio(row: PortfolioRow): Portfolio {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    data: { ...emptyPortfolioData(), ...(row.data ?? {}) },
    template: row.template,
    theme: { ...defaultTheme, ...(row.theme ?? {}) },
    published: row.published,
    views: row.views ?? 0,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function slugify(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return base || 'portfolio';
}

export async function listPortfolios(): Promise<Portfolio[]> {
  const { data, error } = await supabase
    .from('portfolios')
    .select('*')
    .order('updated_at', { ascending: false });
  if (error) throw error;
  return (data ?? []).map(rowToPortfolio);
}

export async function getPortfolio(id: string): Promise<Portfolio | null> {
  const { data, error } = await supabase
    .from('portfolios')
    .select('*')
    .eq('id', id)
    .maybeSingle();
  if (error) throw error;
  return data ? rowToPortfolio(data) : null;
}

export async function createPortfolio(title: string): Promise<Portfolio> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error('You must be signed in to create a portfolio.');

  // Ensure a unique slug even if the user has multiple portfolios.
  const base = slugify(title);
  let slug = base;
  let attempt = 1;
  while (true) {
    const { data: existing } = await supabase
      .from('portfolios')
      .select('id')
      .eq('slug', slug)
      .maybeSingle();
    if (!existing) break;
    slug = `${base}-${++attempt}`;
  }

  const { data, error } = await supabase
    .from('portfolios')
    .insert({ title, slug })
    .select('*')
    .single();
  if (error) throw error;
  return rowToPortfolio(data);
}

export async function updatePortfolio(
  id: string,
  updates: {
    title?: string;
    slug?: string;
    data?: PortfolioData;
    template?: string;
    theme?: PortfolioTheme;
    published?: boolean;
  }
): Promise<Portfolio> {
  const { data, error } = await supabase
    .from('portfolios')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select('*')
    .single();
  if (error) throw error;
  return rowToPortfolio(data);
}

export async function deletePortfolio(id: string): Promise<void> {
  const { error } = await supabase.from('portfolios').delete().eq('id', id);
  if (error) throw error;
}

export async function getPublicPortfolio(
  slug: string
): Promise<PublicPortfolioResult | null> {
  const { data, error } = await supabase.rpc('public_portfolio', { p_slug: slug });
  if (error) throw error;
  const row = (data as PublicPortfolioRow[] | null)?.[0];
  if (!row) return null;
  return {
    title: row.title,
    data: { ...emptyPortfolioData(), ...(row.data ?? {}) },
    template: row.template,
    theme: { ...defaultTheme, ...(row.theme ?? {}) },
    views: row.views ?? 0,
  };
}

export async function incrementViews(slug: string): Promise<void> {
  await supabase.rpc('increment_portfolio_views', { p_slug: slug });
}

export async function uploadProfilePhoto(
  userId: string,
  file: File
): Promise<string> {
  const ext = file.name.split('.').pop() ?? 'jpg';
  const path = `${userId}/${Date.now()}.${ext}`;
  const { error } = await supabase.storage
    .from('portfolio-assets')
    .upload(path, file, { upsert: true, contentType: file.type });
  if (error) throw error;
  const { data } = supabase.storage.from('portfolio-assets').getPublicUrl(path);
  return data.publicUrl;
}

type PublicPortfolioRow = {
  title: string;
  data: Partial<PortfolioData>;
  template: string;
  theme: Partial<PortfolioTheme>;
  views: number;
};

type PublicPortfolioResult = {
  title: string;
  data: PortfolioData;
  template: string;
  theme: PortfolioTheme;
  views: number;
};
