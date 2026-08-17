import { FormEvent, useEffect, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Link } from 'wouter';
import { Check, Eye, EyeOff, LogOut, Pencil, Plus, Save, Trash2 } from 'lucide-react';
import { adminRequest, contentQueryKey, ManagedContent, ManagedNews, ManagedNotice } from '@/lib/content-api';

type Tab = 'school' | 'notices' | 'news';

const inputClass =
  'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15';
const labelClass = 'mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500';

function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  disabled = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'muted' | 'danger';
  disabled?: boolean;
}) {
  const styles = {
    primary: 'bg-primary text-white hover:bg-primary/90',
    muted: 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
    danger: 'bg-red-50 text-red-600 hover:bg-red-100',
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]}`}>
      {children}
    </button>
  );
}

function Login({ onLoggedIn }: { onLoggedIn: () => void }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      await adminRequest('/admin/login', {
        method: 'POST',
        body: JSON.stringify({ password }),
      });
      onLoggedIn();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to log in');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <form onSubmit={submit} className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl shadow-slate-900/10">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-2xl text-white">S</div>
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-amber-600">School management</p>
          <h1 className="font-display text-3xl font-bold text-primary">Admin Login</h1>
          <p className="mt-2 text-sm text-slate-500">Sign in to update website content.</p>
        </div>
        <label className={labelClass} htmlFor="admin-password">Password</label>
        <input
          id="admin-password"
          className={inputClass}
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter admin password"
          autoComplete="new-password"
          autoFocus
          required
        />
        {error && <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}
        <Button type="submit" disabled={loading}>
          {loading ? 'Signing in…' : 'Sign in'}
        </Button>
        <Link href="/" className="mt-5 block text-center text-sm font-medium text-primary hover:underline">← Back to website</Link>
      </form>
    </main>
  );
}

function SchoolInfoEditor({ content, onSaved }: { content: ManagedContent; onSaved: (info: ManagedContent['schoolInfo']) => void }) {
  const [form, setForm] = useState(() => ({
    ...content.schoolInfo,
    phoneText: content.schoolInfo.phone.join(', '),
  }));
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm({ ...content.schoolInfo, phoneText: content.schoolInfo.phone.join(', ') });
  }, [content.schoolInfo]);

  function setField(field: string, value: string | number) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      const result = await adminRequest<{ schoolInfo: ManagedContent['schoolInfo'] }>('/admin/school-info', {
        method: 'PUT',
        body: JSON.stringify({
          ...form,
          established: Number(form.established),
          phone: form.phoneText.split(',').map((phone) => phone.trim()).filter(Boolean),
        }),
      });
      onSaved(result.schoolInfo);
      setMessage('School details saved.');
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Unable to save details');
    } finally {
      setSaving(false);
    }
  }

  const fields: Array<[keyof typeof form, string, string?]> = [
    ['nameEn', 'School name (English)'],
    ['name', 'School name (Hindi)'],
    ['shortName', 'Short name'],
    ['established', 'Established year'],
    ['affiliation', 'Affiliation (Hindi)'],
    ['affiliationEn', 'Affiliation (English)'],
    ['organization', 'Organization'],
    ['address', 'Address'],
    ['email', 'Email'],
    ['mapUrl', 'Map embed URL'],
    ['facebook', 'Facebook URL'],
    ['instagram', 'Instagram URL'],
    ['logoUrl', 'Logo URL'],
  ];

  return (
    <form onSubmit={submit} className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-primary">School details</h2>
        <p className="mt-1 text-sm text-slate-500">These details appear in the header, footer, contact page and school information.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {fields.map(([field, label]) => (
          <label key={field} className={field === 'address' || field === 'organization' ? 'md:col-span-2' : ''}>
            <span className={labelClass}>{label}</span>
            <input
              className={inputClass}
              type={field === 'email' ? 'email' : field === 'established' ? 'number' : 'text'}
              value={String(form[field])}
              onChange={(event) => setField(field, field === 'established' ? Number(event.target.value) : event.target.value)}
              required
            />
          </label>
        ))}
        <label className="md:col-span-2">
          <span className={labelClass}>Phone numbers (comma separated)</span>
          <input className={inputClass} value={form.phoneText} onChange={(event) => setField('phoneText', event.target.value)} required />
        </label>
      </div>
      <div className="flex items-center gap-3">
        <Button type="submit" disabled={saving}><Save className="h-4 w-4" /> {saving ? 'Saving…' : 'Save school details'}</Button>
        {message && <span className="text-sm text-slate-600">{message}</span>}
      </div>
    </form>
  );
}

function NoticeEditor({ item, onDone, onCancel }: { item?: ManagedNotice; onDone: () => void; onCancel?: () => void }) {
  const [text, setText] = useState(item?.text ?? '');
  const [enabled, setEnabled] = useState(item?.enabled ?? true);
  const [sortOrder, setSortOrder] = useState(item?.sortOrder ?? 0);
  const [error, setError] = useState('');

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError('');
    try {
      await adminRequest(item ? `/admin/notices/${item.id}` : '/admin/notices', {
        method: item ? 'PUT' : 'POST',
        body: JSON.stringify({ text, enabled, sortOrder: Number(sortOrder) }),
      });
      onDone();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save notice');
    }
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-primary/15 bg-primary/[0.03] p-4">
      <label className={labelClass}>Notice text</label>
      <textarea className={`${inputClass} min-h-24 resize-y`} value={text} onChange={(event) => setText(event.target.value)} required />
      <div className="mt-3 flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-sm text-slate-600"><input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} /> Visible on website</label>
        <label className="flex items-center gap-2 text-sm text-slate-600">Order <input className={`${inputClass} w-20`} type="number" value={sortOrder} onChange={(event) => setSortOrder(Number(event.target.value))} /></label>
        <div className="ml-auto flex gap-2"><Button type="submit"><Save className="h-4 w-4" /> Save</Button>{onCancel && <Button onClick={onCancel} variant="muted">Cancel</Button>}</div>
      </div>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </form>
  );
}

function NoticesEditor({ content, refresh }: { content: ManagedContent; refresh: () => void }) {
  const [editing, setEditing] = useState<number | 'new' | null>(null);
  const notices = useMemo(() => [...content.notices].sort((a, b) => a.sortOrder - b.sortOrder), [content.notices]);

  async function remove(id: number) {
    if (!window.confirm('Delete this notice?')) return;
    await adminRequest(`/admin/notices/${id}`, { method: 'DELETE' });
    refresh();
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h2 className="font-display text-2xl font-bold text-primary">Notices</h2><p className="mt-1 text-sm text-slate-500">Manage the scrolling announcement bar.</p></div>
        {editing !== 'new' && <Button onClick={() => setEditing('new')}><Plus className="h-4 w-4" /> Add notice</Button>}
      </div>
      {editing === 'new' && <NoticeEditor onDone={() => { setEditing(null); refresh(); }} onCancel={() => setEditing(null)} />}
      <div className="space-y-3">
        {notices.map((notice) => editing === notice.id ? (
          <NoticeEditor key={notice.id} item={notice} onDone={() => { setEditing(null); refresh(); }} onCancel={() => setEditing(null)} />
        ) : (
          <div key={notice.id} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
            {notice.enabled ? <Eye className="mt-0.5 h-4 w-4 text-emerald-600" /> : <EyeOff className="mt-0.5 h-4 w-4 text-slate-400" />}
            <p className={`flex-1 text-sm leading-relaxed ${notice.enabled ? 'text-slate-700' : 'text-slate-400 line-through'}`}>{notice.text}</p>
            <button aria-label="Edit notice" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-primary" onClick={() => setEditing(notice.id)}><Pencil className="h-4 w-4" /></button>
            <button aria-label="Delete notice" className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600" onClick={() => remove(notice.id)}><Trash2 className="h-4 w-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

function NewsEditor({ item, onDone, onCancel }: { item?: ManagedNews; onDone: () => void; onCancel?: () => void }) {
  const [form, setForm] = useState({
    titleHi: item?.titleHi ?? '',
    titleEn: item?.titleEn ?? '',
    date: item?.date?.slice(0, 10) ?? new Date().toISOString().slice(0, 10),
    description: item?.description ?? '',
    published: item?.published ?? true,
  });
  const [error, setError] = useState('');
  const update = (field: string, value: string | boolean) => setForm((current) => ({ ...current, [field]: value }));

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError('');
    try {
      await adminRequest(item ? `/admin/news/${item.id}` : '/admin/news', {
        method: item ? 'PUT' : 'POST',
        body: JSON.stringify(form),
      });
      onDone();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save news');
    }
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-primary/15 bg-primary/[0.03] p-4">
      <div className="grid gap-4 md:grid-cols-2">
        <label><span className={labelClass}>Title (English)</span><input className={inputClass} value={form.titleEn} onChange={(event) => update('titleEn', event.target.value)} required /></label>
        <label><span className={labelClass}>Title (Hindi)</span><input className={inputClass} value={form.titleHi} onChange={(event) => update('titleHi', event.target.value)} required /></label>
        <label><span className={labelClass}>Date</span><input className={inputClass} type="date" value={form.date} onChange={(event) => update('date', event.target.value)} required /></label>
        <label className="flex items-end pb-2"><span className="flex items-center gap-2 text-sm text-slate-600"><input type="checkbox" checked={form.published} onChange={(event) => update('published', event.target.checked)} /> Visible on website</span></label>
        <label className="md:col-span-2"><span className={labelClass}>Description</span><textarea className={`${inputClass} min-h-28 resize-y`} value={form.description} onChange={(event) => update('description', event.target.value)} required /></label>
      </div>
      <div className="mt-4 flex justify-end gap-2"><Button type="submit"><Save className="h-4 w-4" /> Save</Button>{onCancel && <Button onClick={onCancel} variant="muted">Cancel</Button>}</div>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </form>
  );
}

function NewsManager({ content, refresh }: { content: ManagedContent; refresh: () => void }) {
  const [editing, setEditing] = useState<number | 'new' | null>(null);

  async function remove(id: number) {
    if (!window.confirm('Delete this news item?')) return;
    await adminRequest(`/admin/news/${id}`, { method: 'DELETE' });
    refresh();
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h2 className="font-display text-2xl font-bold text-primary">News & events</h2><p className="mt-1 text-sm text-slate-500">Create, edit or hide the updates shown on the home page.</p></div>
        {editing !== 'new' && <Button onClick={() => setEditing('new')}><Plus className="h-4 w-4" /> Add news</Button>}
      </div>
      {editing === 'new' && <NewsEditor onDone={() => { setEditing(null); refresh(); }} onCancel={() => setEditing(null)} />}
      <div className="space-y-3">
        {content.news.map((item) => editing === item.id ? (
          <NewsEditor key={item.id} item={item} onDone={() => { setEditing(null); refresh(); }} onCancel={() => setEditing(null)} />
        ) : (
          <div key={item.id} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
            <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold text-slate-900">{item.titleEn}</h3><span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${item.published ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>{item.published ? 'Published' : 'Hidden'}</span></div><p className="mt-1 text-xs text-amber-600">{item.titleHi} · {item.date.slice(0, 10)}</p><p className="mt-2 line-clamp-2 text-sm text-slate-500">{item.description}</p></div>
            <button aria-label="Edit news" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-primary" onClick={() => setEditing(item.id)}><Pencil className="h-4 w-4" /></button>
            <button aria-label="Delete news" className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600" onClick={() => remove(item.id)}><Trash2 className="h-4 w-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const queryClient = useQueryClient();
  const [content, setContent] = useState<ManagedContent | null>(null);
  const [tab, setTab] = useState<Tab>('school');
  const [error, setError] = useState('');

  async function load() {
    try {
      setError('');
      setContent(await adminRequest<ManagedContent>('/admin/content'));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load content');
    }
  }

  useEffect(() => { void load(); }, []);

  function refresh() {
    void load();
    void queryClient.invalidateQueries({ queryKey: contentQueryKey });
  }

  if (!content) return <div className="flex min-h-screen items-center justify-center bg-slate-100 text-sm text-slate-500">{error || 'Loading admin dashboard…'}</div>;

  const tabs: Array<[Tab, string]> = [['school', 'School details'], ['notices', 'Notices'], ['news', 'News & events']];
  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
          <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-600">SSPD SVM Inter College</p><h1 className="font-display text-2xl font-bold text-primary">Content Manager</h1></div>
          <div className="flex items-center gap-2"><Link href="/" className="hidden rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 sm:block">View website</Link><Button onClick={onLogout} variant="muted"><LogOut className="h-4 w-4" /> Log out</Button></div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <div className="mb-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm">
          <div className="flex min-w-max gap-1">{tabs.map(([value, label]) => <button key={value} onClick={() => setTab(value)} className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${tab === value ? 'bg-primary text-white' : 'text-slate-600 hover:bg-slate-100'}`}>{label}</button>)}</div>
        </div>
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:p-8">
          {tab === 'school' && <SchoolInfoEditor content={content} onSaved={(schoolInfo) => setContent({ ...content, schoolInfo })} />}
          {tab === 'notices' && <NoticesEditor content={content} refresh={refresh} />}
          {tab === 'news' && <NewsManager content={content} refresh={refresh} />}
        </section>
      </main>
    </div>
  );
}

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    adminRequest<{ authenticated: boolean }>('/admin/session')
      .then((result) => setAuthenticated(result.authenticated))
      .catch(() => setAuthenticated(false));
  }, []);

  if (authenticated === null) return <div className="flex min-h-screen items-center justify-center bg-slate-100 text-sm text-slate-500">Checking secure session…</div>;
  if (!authenticated) return <Login onLoggedIn={() => setAuthenticated(true)} />;
  return <Dashboard onLogout={async () => { await adminRequest('/admin/logout', { method: 'POST' }); setAuthenticated(false); }} />;
}