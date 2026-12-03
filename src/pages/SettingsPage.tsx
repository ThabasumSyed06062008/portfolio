import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Loader2, LogOut, ArrowLeft, User as UserIcon } from 'lucide-react';
import { Logo } from '@/components/Navbar';
import { useAuth } from '@/context/AuthContext';
import { signOut } from '@/services/auth';
import { supabase } from '@/lib/supabase';

export function SettingsPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.user_metadata?.name ?? '');
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    setName(user.user_metadata?.name ?? '');
  }, [user]);

  async function handleSave() {
    setSaving(true);
    const { error } = await supabase.auth.updateUser({ data: { name } });
    setSaving(false);
    if (!error) {
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link to="/dashboard" className="btn-ghost px-2" aria-label="Back"><ArrowLeft size={18} /></Link>
            <Logo to="/dashboard" />
          </div>
          <button type="button" onClick={() => signOut()} className="btn-ghost px-2" aria-label="Sign out"><LogOut size={18} /></button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <h1 className="font-display text-2xl font-bold text-stone-900">Profile & settings</h1>

        <div className="card mt-8 p-6">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-stone-900 text-white">
              <UserIcon size={22} />
            </span>
            <div>
              <p className="font-semibold text-stone-900">{name || 'Your account'}</p>
              <p className="text-sm text-stone-500">{user?.email}</p>
            </div>
          </div>

          <div className="mt-6">
            <label htmlFor="settings-name" className="label">Display name</label>
            <input id="settings-name" className="input" value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <button type="button" onClick={handleSave} disabled={saving} className="btn-primary mt-4">
            {saving ? <Loader2 size={15} className="animate-spin" /> : saved ? 'Saved ✓' : 'Save changes'}
          </button>
        </div>

        <div className="card mt-6 p-6">
          <h2 className="font-semibold text-stone-900">Account</h2>
          <p className="mt-1 text-sm text-stone-500">Signed in as {user?.email}</p>
          <button type="button" onClick={async () => { await signOut(); navigate('/'); }} className="btn-danger mt-4">
            <LogOut size={15} /> Sign out
          </button>
        </div>
      </main>
    </div>
  );
}
