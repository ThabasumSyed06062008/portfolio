import { useState, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Loader2, Sparkles, LayoutTemplate, Globe2, QrCode, FileDown, Wand2, ShieldCheck } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { TEMPLATES } from '@/templates/registry';
import { useAuth } from '@/context/AuthContext';

export function LandingPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-16 text-center sm:px-6 sm:pt-24">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
          <Sparkles size={13} /> No coding required
        </span>
        <h1 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight text-stone-900 sm:text-6xl">
          Build a portfolio you're proud to share
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-stone-600">
          PortfolioCraft turns your experience, projects, and skills into a polished personal
          website — with live preview, one-click publishing, and your own shareable link.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to={user ? '/dashboard' : '/register'} className="btn-primary px-6 py-3 text-base">
            {user ? 'Go to dashboard' : 'Create your portfolio'} →
          </Link>
          <a href="#templates" className="btn-secondary px-6 py-3 text-base">Browse templates</a>
        </div>

        {/* Hero preview mock */}
        <div className="mx-auto mt-14 max-w-4xl overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xl">
          <div className="flex items-center gap-1.5 border-b border-stone-100 bg-stone-50 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-red-300" />
            <span className="h-3 w-3 rounded-full bg-amber-300" />
            <span className="h-3 w-3 rounded-full bg-green-300" />
            <span className="ml-3 rounded-md bg-white px-3 py-1 text-xs text-stone-400 ring-1 ring-stone-200">portfoliocraft.app/p/your-name</span>
          </div>
          <div className="grid gap-6 p-6 text-left sm:grid-cols-5 sm:p-10">
            <div className="space-y-3 sm:col-span-2">
              <div className="h-10 w-3/4 rounded-lg bg-stone-900" />
              <div className="h-3 w-1/2 rounded bg-stone-200" />
              <div className="h-3 w-full rounded bg-stone-100" />
              <div className="h-3 w-5/6 rounded bg-stone-100" />
              <div className="flex gap-2 pt-2">
                <div className="h-6 w-16 rounded-full bg-teal-600/20" />
                <div className="h-6 w-14 rounded-full bg-stone-100" />
                <div className="h-6 w-20 rounded-full bg-stone-100" />
              </div>
            </div>
            <div className="space-y-3 rounded-xl bg-stone-50 p-5 sm:col-span-3">
              <div className="h-3 w-1/3 rounded bg-stone-300" />
              <div className="h-2 w-full rounded bg-stone-200" />
              <div className="h-2 w-11/12 rounded bg-stone-200" />
              <div className="h-2 w-4/6 rounded bg-stone-200" />
              <div className="mt-4 h-3 w-1/4 rounded bg-stone-300" />
              <div className="h-2 w-full rounded bg-stone-200" />
              <div className="h-2 w-5/6 rounded bg-stone-200" />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-stone-200 bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center font-display text-3xl font-bold tracking-tight text-stone-900">
            Everything you need to land the opportunity
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: LayoutTemplate, title: '5 professional templates', body: 'From minimal and corporate to bold and creative — every template is fully responsive.' },
              { icon: Wand2, title: 'AI writing assistance', body: 'Polish your About section and project descriptions with suggestions you can edit or reject.' },
              { icon: Globe2, title: 'One-click publishing', body: 'Get a clean public URL like /p/your-name instantly. Update or unpublish any time.' },
              { icon: QrCode, title: 'QR code & sharing', body: 'Every published portfolio gets a scannable QR code — perfect for your resume.' },
              { icon: FileDown, title: 'PDF export', body: 'Download your portfolio as a print-ready PDF to attach to applications.' },
              { icon: ShieldCheck, title: 'Private by default', body: 'Your drafts are visible only to you until you choose to publish.' },
            ].map((f) => (
              <div key={f.title} className="card p-6 transition-shadow hover:shadow-md">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-stone-900 text-white">
                  <f.icon size={18} />
                </span>
                <h3 className="mt-4 font-semibold text-stone-900">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates */}
      <section id="templates" className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center font-display text-3xl font-bold tracking-tight text-stone-900">
            A template for every story
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-stone-600">
            Switch templates at any time — your content carries over automatically.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TEMPLATES.map((t) => (
              <div key={t.id} className="card overflow-hidden transition-shadow hover:shadow-lg">
                <div className={`flex h-40 items-end justify-center bg-gradient-to-br ${t.previewGradient} p-4`}>
                  <div className="w-3/4 space-y-2 rounded-t-lg bg-white p-3 shadow-sm">
                    <div className={`h-2 w-1/2 rounded ${t.previewElement}`} />
                    <div className="h-1.5 w-full rounded bg-stone-200" />
                    <div className="h-1.5 w-5/6 rounded bg-stone-200" />
                    <div className="h-1.5 w-2/3 rounded bg-stone-100" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-stone-900">{t.name}</h3>
                  <p className="mt-1 text-sm text-stone-600">{t.description}</p>
                  <p className="mt-3 text-xs font-medium text-teal-700">Best for: {t.bestFor}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-stone-900 py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Your next opportunity starts with a link
          </h2>
          <p className="mt-4 text-stone-300">
            Join students, developers, and freelancers publishing portfolios in minutes.
          </p>
          <Link to={user ? '/dashboard' : '/register'} className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-base font-semibold text-stone-900 transition-colors hover:bg-stone-200">
            Get started free →
          </Link>
        </div>
      </section>

      <footer className="border-t border-stone-800 bg-stone-950 py-8">
        <p className="text-center text-sm text-stone-500">© {new Date().getFullYear()} PortfolioCraft</p>
      </footer>
    </div>
  );
}

export function AuthPage({ mode }: { mode: 'login' | 'register' }) {
  const isLogin = mode === 'login';
  const navigate = useNavigate();
  const { user } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (user && !loading) {
    // Already signed in — redirect handled by effect below.
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!isLogin && name.trim().length < 2) {
      setError('Please enter your name.');
      setLoading(false);
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.');
      setLoading(false);
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      setLoading(false);
      return;
    }

    const { signUp, signIn } = await import('@/services/auth');
    const { error: authError } = isLogin
      ? await signIn(email, password)
      : await signUp(email, password, name.trim());

    setLoading(false);
    if (authError) {
      const { authErrorMessage } = await import('@/services/auth');
      setError(authErrorMessage(authError));
      return;
    }
    navigate('/dashboard');
  }

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      {/* Left panel */}
      <div className="hidden bg-stone-900 p-12 lg:flex lg:w-1/2 lg:flex-col lg:justify-between">
        <Link to="/" className="font-display text-xl font-bold text-white">PortfolioCraft</Link>
        <div>
          <h2 className="font-display text-3xl font-bold leading-tight text-white">
            {isLogin ? 'Welcome back.' : 'Your portfolio is minutes away.'}
          </h2>
          <ul className="mt-8 space-y-4 text-stone-300">
            {['Choose from 5 professional templates', 'Edit live with instant preview', 'Publish to your own public URL'].map((t) => (
              <li key={t} className="flex items-center gap-3"><Sparkles size={16} className="text-teal-400" /> {t}</li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-stone-500">© {new Date().getFullYear()} PortfolioCraft</p>
      </div>

      {/* Form */}
      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm">
          <Link to="/" className="font-display text-xl font-bold text-stone-900 lg:hidden">PortfolioCraft</Link>
          <h1 className="mt-6 text-2xl font-bold text-stone-900 lg:mt-0">{isLogin ? 'Sign in' : 'Create your account'}</h1>
          <p className="mt-1.5 text-sm text-stone-500">
            {isLogin ? 'Good to see you again.' : 'Free to start. No credit card.'}
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
            {!isLogin && (
              <div>
                <label htmlFor="name" className="label">Your name</label>
                <input id="name" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ada Lovelace" autoComplete="name" />
              </div>
            )}
            <div>
              <label htmlFor="email" className="label">Email</label>
              <input id="email" type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required />
            </div>
            <div>
              <label htmlFor="password" className="label">Password</label>
              <input id="password" type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" autoComplete={isLogin ? 'current-password' : 'new-password'} required minLength={6} />
            </div>

            {error && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">{error}</p>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full py-3">
              {loading ? <Loader2 size={16} className="animate-spin" /> : isLogin ? 'Sign in' : 'Create account'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-stone-500">
            {isLogin ? (
              <>New here? <Link to="/register" className="font-semibold text-stone-900 hover:underline">Create an account</Link></>
            ) : (
              <>Already have an account? <Link to="/login" className="font-semibold text-stone-900 hover:underline">Sign in</Link></>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
