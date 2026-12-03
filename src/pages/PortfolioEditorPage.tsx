import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft, Globe2, GripVertical, Image as ImageIcon, LayoutTemplate,
  Link2, Loader2, Palette, QrCode, Save, Share2, Sparkles, User, Download, Eye, EyeOff,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { supabase } from '@/lib/supabase';
import { getPortfolio, updatePortfolio, uploadProfilePhoto } from '@/services/portfolios';
import { useAuth } from '@/context/AuthContext';
import { useDebouncedSave } from '@/context/ProtectedRoute';
import { PortfolioPreview } from '@/components/PortfolioPreview';
import { TEMPLATES, getTemplateMeta } from '@/templates/registry';
import { FONT_OPTIONS } from '@/templates/TemplateRenderer';
import { completeness } from '@/utils/portfolio-utils';
import { qualityScore, recommendTemplate, generateAboutMe } from '@/services/ai-assist';
import { TextField } from '@/components/FormFields';
import {
  AboutSectionForm, SkillsSectionForm, ExperienceSectionForm, EducationSectionForm,
  ProjectsSectionForm, CertificationsSectionForm, AchievementsSectionForm, LinksSectionForm, SectionsForm,
} from '@/forms/SectionForms';
import type { Portfolio, PortfolioData, PortfolioTheme } from '@/types/portfolio';

const ACCENTS = ['#0f766e', '#1d4ed8', '#b45309', '#be123c', '#4d7c0f', '#7c3aed', '#0e7490', '#18181b'];

const SECTION_TABS = [
  { id: 'about', label: 'About', icon: User },
  { id: 'skills', label: 'Skills', icon: Sparkles },
  { id: 'experience', label: 'Experience', icon: GripVertical },
  { id: 'projects', label: 'Projects', icon: LayoutTemplate },
  { id: 'education', label: 'Education', icon: User },
  { id: 'certifications', label: 'Certs', icon: Sparkles },
  { id: 'achievements', label: 'Achievements', icon: Sparkles },
  { id: 'links', label: 'Links', icon: Link2 },
  { id: 'sections', label: 'Layout', icon: GripVertical },
  { id: 'design', label: 'Design', icon: Palette },
] as const;

export function PortfolioEditorPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [tab, setTab] = useState<string>('about');
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [shareOpen, setShareOpen] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!id) return;
    getPortfolio(id)
      .then((p) => {
        if (!p) setNotFound(true);
        else setPortfolio(p);
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [id]);

  const data = portfolio?.data;
  const { percent, missing } = useMemo(() => completeness(data ?? emptyData()), [data]);
  const quality = useMemo(() => (data ? qualityScore(data) : null), [data]);
  const rec = useMemo(() => (data ? recommendTemplate(data) : null), [data]);

  const { saving, savedAt, error: saveError } = useDebouncedSave(
    portfolio ? { data: portfolio.data, theme: portfolio.theme, template: portfolio.template, title: portfolio.title, slug: portfolio.slug } : null,
    async (value) => {
      if (!value || !id || !portfolio) return;
      await updatePortfolio(id, value);
    }
  );

  if (loading) {
    return <Centered><Loader2 className="h-6 w-6 animate-spin text-stone-400" /></Centered>;
  }
  if (notFound || !portfolio || !data) {
    return <Centered><p className="text-stone-500">Portfolio not found.</p></Centered>;
  }

  const publicUrl = `${window.location.origin}/p/${portfolio.slug}`;

  function patchData(patch: Partial<PortfolioData>) {
    setPortfolio((p) => (p ? { ...p, data: { ...p.data, ...patch } } : p));
  }
  function patchTheme(patch: Partial<PortfolioTheme>) {
    setPortfolio((p) => (p ? { ...p, theme: { ...p.theme, ...patch } } : p));
  }

  async function handlePhoto(file: File) {
    if (!user || !file.type.startsWith('image/') || file.size > 5 * 1024 * 1024) {
      alert('Please choose an image under 5 MB.');
      return;
    }
    try {
      const url = await uploadProfilePhoto(user.id, file);
      patchData({ photoUrl: url });
    } catch {
      alert('Photo upload failed. Please try again.');
    }
  }

  async function togglePublish() {
    if (!id) return;
    setPublishing(true);
    try {
      const updated = await updatePortfolio(id, { published: !portfolio!.published });
      setPortfolio(updated);
      if (updated.published) setShareOpen(true);
    } catch {
      alert('Could not change publish status. Please try again.');
    } finally {
      setPublishing(false);
    }
  }

  async function applyRecommendation() {
    if (!rec || !id) return;
    const updated = await updatePortfolio(id, { template: rec.templateId });
    setPortfolio(updated);
  }

  return (
    <div className="flex h-screen flex-col bg-stone-100">
      {/* Top bar */}
      <header className="no-print flex h-14 items-center justify-between border-b border-stone-200 bg-white px-3 sm:px-4">
        <div className="flex items-center gap-3">
          <Link to="/dashboard" className="btn-ghost px-2"><ArrowLeft size={18} /></Link>
          <input
            value={portfolio.title}
            onChange={(e) => setPortfolio({ ...portfolio, title: e.target.value })}
            className="w-36 rounded border-0 bg-transparent p-1 text-sm font-semibold text-stone-900 hover:bg-stone-100 focus:bg-stone-100 sm:w-auto"
            aria-label="Portfolio name"
          />
          <span className="hidden items-center gap-1.5 text-xs text-stone-400 sm:flex">
            {saving ? <><Loader2 size={12} className="animate-spin" /> Saving…</> : saveError ? <span className="text-red-600">{saveError}</span> : savedAt ? <><Save size={12} /> Saved</> : null}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setPreviewMode(previewMode === 'desktop' ? 'mobile' : 'desktop')} className="btn-ghost px-2" aria-label="Toggle preview width">
            {previewMode === 'desktop' ? <Eye size={18} /> : <Eye size={18} className="text-stone-900" />}
          </button>
          <DownloadPDFButton portfolioId={portfolio.id} />
          <button type="button" onClick={() => setShareOpen(true)} className="btn-secondary"><Share2 size={15} /> <span className="hidden sm:inline">Share</span></button>
          <button type="button" onClick={togglePublish} disabled={publishing} className="btn-primary">
            {publishing ? <Loader2 size={15} className="animate-spin" /> : <Globe2 size={15} />}
            {portfolio.published ? 'Unpublish' : 'Publish'}
          </button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        {/* Editor pane */}
        <div className="thin-scroll no-print w-full overflow-y-auto border-r border-stone-200 bg-stone-50 lg:w-[420px] lg:shrink-0">
          {/* Completeness */}
          <div className="border-b border-stone-200 bg-white p-4">
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-medium text-stone-600">Portfolio completeness</span>
              <span className="font-semibold" style={{ color: percent >= 80 ? '#15803d' : percent >= 50 ? '#b45309' : '#b91c1c' }}>{percent}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-stone-100">
              <div className="h-full rounded-full bg-stone-900 transition-all" style={{ width: `${percent}%` }} />
            </div>
            {missing.length > 0 && <p className="mt-2 text-xs text-stone-500">Still needed: {missing.slice(0, 3).join(', ')}{missing.length > 3 ? ` +${missing.length - 3} more` : ''}</p>}
          </div>

          {/* Tabs */}
          <div className="sticky top-0 z-10 flex gap-1 overflow-x-auto border-b border-stone-200 bg-stone-50 px-3 py-2">
            {SECTION_TABS.map(({ id: t, label, icon: Icon }) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${tab === t ? 'bg-stone-900 text-white' : 'text-stone-600 hover:bg-stone-200'}`}
              >
                <Icon size={13} /> {label}
              </button>
            ))}
          </div>

          <div className="p-4">
            {tab === 'about' && <AboutSectionForm data={data} onChange={patchData} />}
            {tab === 'skills' && <SkillsSectionForm data={data} onChange={patchData} />}
            {tab === 'experience' && <ExperienceSectionForm data={data} onChange={patchData} />}
            {tab === 'projects' && <ProjectsSectionForm data={data} onChange={patchData} />}
            {tab === 'education' && <EducationSectionForm data={data} onChange={patchData} />}
            {tab === 'certifications' && <CertificationsSectionForm data={data} onChange={patchData} />}
            {tab === 'achievements' && <AchievementsSectionForm data={data} onChange={patchData} />}
            {tab === 'links' && <LinksSectionForm data={data} onChange={patchData} />}
            {tab === 'sections' && <SectionsForm data={data} onChange={patchData} />}

            {tab === 'design' && (
              <div className="space-y-6">
                <div>
                  <p className="label">Template</p>
                  <div className="space-y-2">
                    {TEMPLATES.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setPortfolio((p) => (p ? { ...p, template: t.id } : p))}
                        className={`w-full rounded-lg border p-3 text-left transition-colors ${portfolio.template === t.id ? 'border-stone-900 bg-stone-50' : 'border-stone-200 hover:border-stone-400'}`}
                      >
                        <span className="text-sm font-semibold text-stone-900">{t.name}</span>
                        <span className="block text-xs text-stone-500">{t.bestFor}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="label">Accent color</p>
                  <div className="flex flex-wrap gap-2">
                    {ACCENTS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        aria-label={`Accent ${c}`}
                        onClick={() => patchTheme({ accent: c })}
                        className={`h-8 w-8 rounded-full border-2 transition-transform hover:scale-110 ${portfolio.theme.accent === c ? 'border-stone-900' : 'border-transparent'}`}
                        style={{ background: c }}
                      />
                    ))}
                  </div>
                </div>
                <TextField
                  id="customAccent"
                  label="Custom accent"
                  type="color"
                  value={portfolio.theme.accent}
                  onChange={(e) => patchTheme({ accent: e.target.value })}
                />
                <div>
                  <p className="label">Font</p>
                  <select className="input" value={portfolio.theme.font} onChange={(e) => patchTheme({ font: e.target.value })}>
                    {FONT_OPTIONS.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
                  </select>
                </div>
              </div>
            )}

            {/* AI insights */}
            {tab === 'about' && quality && rec && (
              <div className="mt-6 rounded-xl border border-teal-200 bg-teal-50 p-4">
                <p className="flex items-center gap-1.5 text-sm font-semibold text-teal-900"><Sparkles size={14} /> AI insights</p>
                <p className="mt-2 text-xs font-medium text-teal-900">Quality score: {quality.score}%</p>
                {quality.strengths.map((s, i) => <p key={i} className="mt-1 text-xs text-teal-800">✓ {s}</p>)}
                {quality.issues.slice(0, 3).map((s, i) => <p key={i} className="mt-1 text-xs text-stone-600">• {s}</p>)}
                {rec.templateId !== portfolio.template && (
                  <button type="button" onClick={applyRecommendation} className="mt-3 rounded-md bg-teal-700 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-teal-800">
                    Switch to {getTemplateMeta(rec.templateId).name}
                  </button>
                )}
                {!data.about && (
                  <button
                    type="button"
                    onClick={() => patchData({ about: generateAboutMe(data) })}
                    className="mt-2 block text-xs font-semibold text-teal-700 hover:text-teal-900"
                  >
                    ✦ Draft an About section from my info
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Preview pane */}
        <div className="hidden min-w-0 flex-1 lg:block">
          <div className="thin-scroll h-full overflow-y-auto">
            <div id="print-area" className="print-area">
              <PortfolioPreview
                data={data}
                theme={portfolio.theme}
                templateId={portfolio.template}
                title={portfolio.title}
                scale={previewMode === 'mobile' ? 'mobile' : 'full'}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile preview hint */}
      <p className="no-print border-t border-stone-200 bg-white py-2 text-center text-xs text-stone-400 lg:hidden">
        Live preview is available on larger screens — everything you type is saved automatically.
      </p>

      {/* Share modal */}
      {shareOpen && (
        <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={() => setShareOpen(false)}>
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-lg font-bold text-stone-900">{portfolio.published ? 'Share your portfolio' : 'Portfolio not published'}</h2>
            {portfolio.published ? (
              <>
                <p className="mt-1 text-sm text-stone-500">Anyone with this link can view your portfolio.</p>
                <div className="mt-4 flex items-center gap-2 rounded-lg border border-stone-200 bg-stone-50 p-2">
                  <input readOnly value={publicUrl} className="min-w-0 flex-1 bg-transparent text-xs text-stone-700 focus:outline-none" />
                  <button type="button" onClick={() => navigator.clipboard.writeText(publicUrl)} className="btn-primary px-3 py-1.5 text-xs">Copy</button>
                </div>
                <div className="mt-4 flex justify-center rounded-lg bg-stone-50 p-4">
                  <QRCodeSVG value={publicUrl} size={140} />
                </div>
                <p className="mt-2 text-center text-xs text-stone-400">Scan to open on another device</p>
              </>
            ) : (
              <p className="mt-2 text-sm text-stone-600">Publish your portfolio first to get a shareable link and QR code.</p>
            )}
            <button type="button" onClick={() => setShareOpen(false)} className="btn-secondary mt-5 w-full">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

function DownloadPDFButton({ portfolioId }: { portfolioId: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        const el = document.getElementById('print-area');
        if (!el) {
          window.print();
          return;
        }
        el.classList.add('printing');
        window.print();
        setTimeout(() => el.classList.remove('printing'), 500);
      }}
      className="btn-secondary"
      data-portfolio-id={portfolioId}
    >
      <Download size={15} /> <span className="hidden sm:inline">PDF</span>
    </button>
  );
}

function Centered({ children }: { children: React.ReactNode }) {
  return <div className="flex min-h-screen items-center justify-center">{children}</div>;
}

function emptyData(): PortfolioData {
  return {
    fullName: '', title: '', tagline: '', about: '', email: '', phone: '', location: '', photoUrl: '',
    skills: [], softSkills: [], experience: [], education: [], projects: [], certifications: [], achievements: [],
    social: { github: '', linkedin: '', twitter: '', website: '' }, sections: ['about', 'skills', 'experience', 'projects', 'education', 'certifications', 'achievements', 'contact'], language: 'en',
  };
}
