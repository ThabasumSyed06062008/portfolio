import { createClient } from '@supabase/supabase-js';
import type { PortfolioData, PortfolioTheme } from '@/types/portfolio';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

if (!url || !anonKey) {
  // Hosted environments inject these automatically; this guards local misconfiguration.
  console.warn('Supabase env vars (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY) are not set.');
}

export const supabase = createClient(
  url ?? 'http://localhost:54321',
  anonKey ?? 'public-anon-key'
);

export type PortfolioRow = {
  id: string;
  user_id: string;
  title: string;
  slug: string;
  data: PortfolioData;
  template: string;
  theme: PortfolioTheme;
  published: boolean;
  views: number;
  created_at: string;
  updated_at: string;
};

export type PublicPortfolio = {
  slug: string;
  title: string;
  data: PortfolioData;
  template: string;
  theme: PortfolioTheme;
  views: number;
};
