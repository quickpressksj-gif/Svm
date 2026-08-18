import { FormEvent, ReactNode, useEffect, useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import {
  BookOpen,
  Check,
  ChevronRight,
  ClipboardList,
  FileText,
  ImagePlus,
  LayoutDashboard,
  LogOut,
  Menu,
  Pencil,
  Plus,
  Save,
  Settings,
  Trash2,
  UserRound,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  adminRequest,
  contentQueryKey,
  ManagedContent,
  ManagedEnquiry,
  ManagedFaculty,
  ManagedGallery,
  ManagedNews,
  ManagedNotice,
  ManagedPage,
} from "@/lib/content-api";

type Section = "dashboard" | "school" | "pages" | "faculty" | "gallery" | "notices" | "news" | "enquiries" | "settings";
const inputClass = "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15";
const labelClass = "mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500";

function Button({ children, onClick, type = "button", variant = "primary", disabled = false }: {
  children: ReactNode; onClick?: () => void; type?: "button" | "submit"; variant?: "primary" | "muted" | "danger"; disabled?: boolean;
}) {
  const styles = {
    primary: "bg-primary text-white hover:bg-primary/90",
    muted: "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
    danger: "bg-red-50 text-red-600 hover:bg-red-100",
  };
  return <button type={type} onClick={onClick} disabled={disabled} className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]}`}>{children}</button>;
}

function Field({ label, value, onChange, type = "text", placeholder, required = true }: {
  label: string; value: string | number; onChange: (value: string) => void; type?: string; placeholder?: string; required?: boolean;
}) {
  return <label className="block"><span className={labelClass}>{label}</span><input className={inputClass} type={type} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} required={required} /></label>;
}

function TextField({ label, value, onChange, rows = 5 }: { label: string; value: string; onChange: (value: string) => void; rows?: number }) {
  return <label className="block"><span className={labelClass}>{label}</span><textarea className={`${inputClass} min-h-28 resize-y`} rows={rows} value={value} onChange={(event) => onChange(event.target.value)} /></label>;
}

function Panel({ title, description, children, action }: { title: string; description?: string; children: ReactNode; action?: ReactNode }) {
  return <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
    <div className="mb-6 flex flex-wrap items-start justify-between gap-3"><div><h2 className="font-display text-2xl font-bold text-primary">{title}</h2>{description && <p className="mt-1 text-sm text-slate-500">{description}</p>}</div>{action}</div>
    {children}
  </section>;
}

function Login({ onLoggedIn }: { onLoggedIn: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function submit(event: FormEvent) {
    event.preventDefault(); setError(""); setLoading(true);
    try { await adminRequest("/admin/login", { method: "POST", body: JSON.stringify({ password }) }); onLoggedIn(); }
    catch (err) { setError(err instanceof Error ? err.message : "Unable to log in"); }
    finally { setLoading(false); }
  }
  return <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,#dbeafe,transparent_42%),#f1f5f9] px-4">
    <form onSubmit={submit} className="w-full max-w-md rounded-[2rem] border border-white/80 bg-white p-8 shadow-2xl shadow-slate-900/10">
      <div className="mb-8 text-center"><div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-2xl font-bold text-white">S</div><p className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-amber-600">School management</p><h1 className="font-display text-3xl font-bold text-primary">Admin Panel</h1><p className="mt-2 text-sm text-slate-500">Manage every part of the school website securely.</p></div>
      <Field label="Admin password" value={password} onChange={setPassword} type="password" placeholder="Enter either admin password" />
      {error && <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}
      <div className="mt-5"><Button type="submit" disabled={loading}>{loading ? "Signing in…" : "Sign in securely"}</Button></div>
      <Link href="/" className="mt-5 block text-center text-sm font-medium text-primary hover:underline">← Back to website</Link>
    </form>
  </main>;
}

async function uploadImage(file: File) {
  const metadata = { name: file.name, size: file.size, contentType: file.type || "application/octet-stream" };
  const result = await adminRequest<{ uploadURL: string; objectPath: string }>("/storage/uploads/request-url", { method: "POST", body: JSON.stringify(metadata) });
  const response = await fetch(result.uploadURL, { method: "PUT", body: file, headers: { "Content-Type": metadata.contentType } });
  if (!response.ok) throw new Error("Image upload failed.");
  await adminRequest("/storage/uploads/complete", { method: "POST", body: JSON.stringify({ objectPath: result.objectPath }) });
  return `/api/storage${result.objectPath}`;
}

function DashboardHome({ content, setSection }: { content: ManagedContent; setSection: (section: Section) => void }) {
  const stats: Array<{ label: string; value: number | string; target: Section; Icon: LucideIcon }> = [
    { label: "Faculty members", value: content.faculty.length, target: "faculty", Icon: Users },
    { label: "Gallery photos", value: content.gallery.length, target: "gallery", Icon: ImagePlus },
    { label: "Notices", value: content.notices.length, target: "notices", Icon: ClipboardList },
    { label: "Enquiries", value: "View", target: "enquiries", Icon: FileText },
  ];
  return <div className="space-y-6">
    <div className="rounded-3xl bg-primary p-6 text-white shadow-xl shadow-primary/15 md:p-8"><p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">SSPD SVM Inter College</p><h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">Good morning, administrator</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-white/70">Your website content is connected. Use the sections below to keep school information, staff profiles, notices and media up to date.</p></div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map(({ label, value, target, Icon }) => <button key={label} onClick={() => setSection(target)} className="group rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-md"><div className="flex items-center justify-between"><span className="text-sm font-semibold text-slate-600">{label}</span><Icon className="h-5 w-5 text-primary/60" /></div><p className="mt-4 font-display text-3xl font-bold text-primary">{value}</p><span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-amber-600">Manage <ChevronRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" /></span></button>)}</div>
    <Panel title="Quick actions" description="Jump directly to the content you update most often."><div className="grid gap-3 sm:grid-cols-3">{([["Add teacher", "faculty", Users], ["Add gallery photo", "gallery", ImagePlus], ["Publish notice", "notices", ClipboardList]] as Array<[string, Section, LucideIcon]>).map(([label, target, Icon]) => <button key={label} onClick={() => setSection(target)} className="flex items-center gap-3 rounded-2xl border border-slate-200 p-4 text-left transition hover:border-primary/30 hover:bg-slate-50"><span className="rounded-xl bg-amber-50 p-2.5 text-amber-600"><Icon className="h-5 w-5" /></span><span className="text-sm font-semibold text-slate-700">{label}</span><ChevronRight className="ml-auto h-4 w-4 text-slate-400" /></button>)}</div></Panel>
  </div>;
}

function SchoolEditor({ content, onSaved }: { content: ManagedContent; onSaved: (schoolInfo: ManagedContent["schoolInfo"]) => void }) {
  const [form, setForm] = useState({ ...content.schoolInfo, phoneText: content.schoolInfo.phone.join(", ") });
  const [message, setMessage] = useState("");
  const set = (key: string, value: string | number) => setForm((current) => ({ ...current, [key]: value }));
  async function save(event: FormEvent) {
    event.preventDefault(); setMessage("");
    try { const result = await adminRequest<{ schoolInfo: ManagedContent["schoolInfo"] }>("/admin/school-info", { method: "PUT", body: JSON.stringify({ ...form, phone: form.phoneText.split(",").map((item) => item.trim()).filter(Boolean) }) }); onSaved(result.schoolInfo); setMessage("School details saved successfully."); }
    catch (err) { setMessage(err instanceof Error ? err.message : "Unable to save details."); }
  }
  return <Panel title="School details" description="Update the identity and contact information shown across the public website."><form onSubmit={save} className="grid gap-5 md:grid-cols-2">{[["name", "School name (Hindi)"], ["nameEn", "School name (English)"], ["shortName", "Short name"], ["established", "Established year"], ["affiliation", "Affiliation (Hindi)"], ["affiliationEn", "Affiliation (English)"], ["organization", "Managing organization"], ["email", "Email"], ["mapUrl", "Map URL"], ["facebook", "Facebook URL"], ["instagram", "Instagram URL"], ["logoUrl", "Logo URL"]].map(([key, label]) => <Field key={key} label={label} value={form[key as keyof typeof form] as string | number} onChange={(value) => set(key, key === "established" ? Number(value) : value)} type={key === "established" ? "number" : "text"} />)}<Field label="Phone numbers (comma separated)" value={form.phoneText} onChange={(value) => set("phoneText", value)} /><div className="flex items-center gap-3 md:col-span-2"><Button type="submit"><Save className="h-4 w-4" /> Save school details</Button>{message && <span className={`text-sm ${message.includes("success") ? "text-emerald-600" : "text-red-600"}`}>{message}</span>}</div></form></Panel>;
}

function PageEditor({ content, refresh }: { content: ManagedContent; refresh: () => void }) {
  const [slug, setSlug] = useState(content.pages[0]?.slug ?? "about");
  const page = content.pages.find((item) => item.slug === slug) ?? content.pages[0];
  const [form, setForm] = useState(page ?? { title: "", titleHi: "", body: "", bodyHi: "", published: true });
  const [message, setMessage] = useState("");
  useEffect(() => { if (page) setForm(page); }, [slug, content.pages]);
  if (!page) return <Panel title="Website pages"><p className="text-sm text-slate-500">No page content is available yet.</p></Panel>;
  async function save(event: FormEvent) {
    event.preventDefault(); setMessage("");
    try { await adminRequest(`/admin/pages/${slug}`, { method: "PUT", body: JSON.stringify({ title: form.title, titleHi: form.titleHi, body: form.body, bodyHi: form.bodyHi, published: form.published }) }); setMessage("Page content saved."); refresh(); }
    catch (err) { setMessage(err instanceof Error ? err.message : "Unable to save page."); }
  }
  return <Panel title="Website pages" description="Edit the copy used for your main website and admissions pages."><div className="mb-6 flex flex-wrap gap-2">{content.pages.map((item) => <button key={item.slug} onClick={() => setSlug(item.slug)} className={`rounded-xl px-3.5 py-2 text-sm font-semibold transition ${item.slug === slug ? "bg-primary text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>{item.title}</button>)}</div><form onSubmit={save} className="grid gap-5 md:grid-cols-2"><Field label="Page title (English)" value={form.title} onChange={(value) => setForm({ ...form, title: value })} /><Field label="Page title (Hindi)" value={form.titleHi} onChange={(value) => setForm({ ...form, titleHi: value })} /><TextField label="Page content (English)" value={form.body} onChange={(value) => setForm({ ...form, body: value })} /><TextField label="Page content (Hindi)" value={form.bodyHi} onChange={(value) => setForm({ ...form, bodyHi: value })} /><label className="flex items-center gap-2 text-sm font-semibold text-slate-700"><input type="checkbox" checked={form.published} onChange={(event) => setForm({ ...form, published: event.target.checked })} className="h-4 w-4 accent-primary" /> Show this page content publicly</label><div className="flex items-center gap-3 md:col-span-2"><Button type="submit"><Save className="h-4 w-4" /> Save page</Button>{message && <span className="text-sm text-emerald-600">{message}</span>}</div></form></Panel>;
}

function FacultyManager({ content, refresh }: { content: ManagedContent; refresh: () => void }) {
  const empty: Omit<ManagedFaculty, "id"> = { category: "teaching", name: "", nameEn: "", role: "", roleEn: "", qualification: "", imageUrl: "", published: true, sortOrder: 0 };
  const [editing, setEditing] = useState<ManagedFaculty | null>(null);
  const [form, setForm] = useState<Omit<ManagedFaculty, "id">>(empty);
  const [message, setMessage] = useState("");
  const start = (member?: ManagedFaculty) => { setEditing(member ?? null); setForm(member ? { ...member } : empty); setMessage(""); };
  async function save(event: FormEvent) {
    event.preventDefault(); setMessage("");
    try { await adminRequest(editing ? `/admin/faculty/${editing.id}` : "/admin/faculty", { method: editing ? "PUT" : "POST", body: JSON.stringify(form) }); setMessage("Faculty profile saved."); refresh(); setEditing(null); setForm(empty); }
    catch (err) { setMessage(err instanceof Error ? err.message : "Unable to save faculty profile."); }
  }
  async function remove(id: number) { if (!window.confirm("Delete this faculty profile?")) return; await adminRequest(`/admin/faculty/${id}`, { method: "DELETE" }); refresh(); }
  async function chooseImage(file: File) { try { const imageUrl = await uploadImage(file); setForm((current) => ({ ...current, imageUrl })); setMessage("Photo uploaded. Save the profile to apply it."); } catch (err) { setMessage(err instanceof Error ? err.message : "Unable to upload photo."); } }
  return <div className="space-y-6"><Panel title="Teaching & administrative faculty" description="Add, edit, publish and replace the photo for every teacher and staff member." action={<Button onClick={() => start()}><Plus className="h-4 w-4" /> Add member</Button>}>{content.faculty.length === 0 ? <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">No faculty profiles yet. Add the first teacher or staff member.</div> : <div className="grid gap-3">{content.faculty.map((member) => <div key={member.id} className="flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 p-3.5"><div className="h-14 w-14 overflow-hidden rounded-xl bg-slate-100">{member.imageUrl ? <img src={member.imageUrl} alt="" className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-primary"><UserRound className="h-6 w-6" /></div>}</div><div className="min-w-0 flex-1"><p className="font-semibold text-slate-800">{member.nameEn}</p><p className="text-sm text-slate-500">{member.roleEn} · {member.category}</p></div><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${member.published ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>{member.published ? "Published" : "Hidden"}</span><Button variant="muted" onClick={() => start(member)}><Pencil className="h-4 w-4" /> Edit</Button><Button variant="danger" onClick={() => void remove(member.id)}><Trash2 className="h-4 w-4" /></Button></div>)}</div>}</Panel>
    {(editing || form.name === "") && (editing || message || content.faculty.length === 0) && <Panel title={editing ? "Edit faculty profile" : "Add faculty profile"} description="The photo and details will appear on the public faculty page after saving."><form onSubmit={save} className="grid gap-5 md:grid-cols-2"><Field label="Name (English)" value={form.nameEn} onChange={(value) => setForm({ ...form, nameEn: value })} /><Field label="Name (Hindi)" value={form.name} onChange={(value) => setForm({ ...form, name: value })} /><Field label="Role (English)" value={form.roleEn} onChange={(value) => setForm({ ...form, roleEn: value })} /><Field label="Role (Hindi)" value={form.role} onChange={(value) => setForm({ ...form, role: value })} /><Field label="Qualification" value={form.qualification} onChange={(value) => setForm({ ...form, qualification: value })} /><label className="block"><span className={labelClass}>Category</span><select className={inputClass} value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value as ManagedFaculty["category"] })}><option value="teaching">Teaching</option><option value="administrative">Administrative</option><option value="group-d">Group D</option></select></label><div className="md:col-span-2"><span className={labelClass}>Profile photo</span><div className="flex flex-wrap items-center gap-4"><div className="h-20 w-20 overflow-hidden rounded-2xl bg-slate-100">{form.imageUrl && <img src={form.imageUrl} alt="" className="h-full w-full object-cover" />}</div><label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"><ImagePlus className="h-4 w-4" /> Upload photo<input type="file" accept="image/*" className="hidden" onChange={(event) => { const file = event.target.files?.[0]; if (file) void chooseImage(file); }} /></label></div></div><label className="flex items-center gap-2 text-sm font-semibold text-slate-700"><input type="checkbox" checked={form.published} onChange={(event) => setForm({ ...form, published: event.target.checked })} className="h-4 w-4 accent-primary" /> Publish profile</label><div className="flex items-center gap-3 md:col-span-2"><Button type="submit"><Save className="h-4 w-4" /> Save profile</Button><Button variant="muted" onClick={() => { setEditing(null); setForm(empty); }}>Cancel</Button>{message && <span className="text-sm text-emerald-600">{message}</span>}</div></form></Panel>}
  </div>;
}

function GalleryManager({ content, refresh }: { content: ManagedContent; refresh: () => void }) {
  const empty = { title: "", alt: "", imageUrl: "", published: true, sortOrder: 0 };
  const [editing, setEditing] = useState<ManagedGallery | null>(null);
  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState("");
  function start(item?: ManagedGallery) { setEditing(item ?? null); setForm(item ? { ...item } : empty); setMessage(""); }
  async function save(event: FormEvent) { event.preventDefault(); try { await adminRequest(editing ? `/admin/gallery/${editing.id}` : "/admin/gallery", { method: editing ? "PUT" : "POST", body: JSON.stringify(form) }); setMessage("Gallery photo saved."); refresh(); start(); } catch (err) { setMessage(err instanceof Error ? err.message : "Unable to save gallery photo."); } }
  async function remove(id: number) { if (!window.confirm("Delete this gallery photo?")) return; await adminRequest(`/admin/gallery/${id}`, { method: "DELETE" }); refresh(); }
  async function chooseImage(file: File) { try { const imageUrl = await uploadImage(file); setForm((current) => ({ ...current, imageUrl })); setMessage("Photo uploaded. Save to publish it."); } catch (err) { setMessage(err instanceof Error ? err.message : "Unable to upload photo."); } }
  return <div className="space-y-6"><Panel title="Gallery" description="Upload school event photos and control which images appear publicly." action={<Button onClick={() => start()}><Plus className="h-4 w-4" /> Add photo</Button>}>{content.gallery.length === 0 ? <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">No uploaded gallery photos yet.</div> : <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{content.gallery.map((item) => <div key={item.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white"><div className="aspect-[4/3] bg-slate-100">{item.imageUrl && <img src={item.imageUrl} alt={item.alt} className="h-full w-full object-cover" />}</div><div className="p-4"><p className="font-semibold text-slate-800">{item.title}</p><p className="mt-1 text-xs text-slate-500">{item.published ? "Published" : "Hidden"}</p><div className="mt-3 flex gap-2"><Button variant="muted" onClick={() => start(item)}><Pencil className="h-4 w-4" /> Edit</Button><Button variant="danger" onClick={() => void remove(item.id)}><Trash2 className="h-4 w-4" /></Button></div></div></div>)}</div>}</Panel>
    {(editing || form.imageUrl || message || content.gallery.length === 0) && <Panel title={editing ? "Edit gallery photo" : "Add gallery photo"}><form onSubmit={save} className="grid gap-5 md:grid-cols-2"><Field label="Photo title" value={form.title} onChange={(value) => setForm({ ...form, title: value })} /><Field label="Alt text" value={form.alt} onChange={(value) => setForm({ ...form, alt: value })} /><div className="md:col-span-2"><span className={labelClass}>Image</span><div className="flex flex-wrap items-center gap-4"><div className="h-24 w-32 overflow-hidden rounded-xl bg-slate-100">{form.imageUrl && <img src={form.imageUrl} alt="" className="h-full w-full object-cover" />}</div><label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"><ImagePlus className="h-4 w-4" /> Upload image<input type="file" accept="image/*" className="hidden" onChange={(event) => { const file = event.target.files?.[0]; if (file) void chooseImage(file); }} /></label></div></div><label className="flex items-center gap-2 text-sm font-semibold text-slate-700"><input type="checkbox" checked={form.published} onChange={(event) => setForm({ ...form, published: event.target.checked })} className="h-4 w-4 accent-primary" /> Show in public gallery</label><div className="flex items-center gap-3 md:col-span-2"><Button type="submit" disabled={!form.imageUrl}><Save className="h-4 w-4" /> Save photo</Button><Button variant="muted" onClick={() => start()}>Cancel</Button>{message && <span className="text-sm text-emerald-600">{message}</span>}</div></form></Panel>}
  </div>;
}

function NoticesManager({ content, refresh }: { content: ManagedContent; refresh: () => void }) {
  const empty = { text: "", enabled: true, sortOrder: 0 };
  const [editing, setEditing] = useState<ManagedNotice | null>(null);
  const [form, setForm] = useState(empty);
  async function save(event: FormEvent) { event.preventDefault(); await adminRequest(editing ? `/admin/notices/${editing.id}` : "/admin/notices", { method: editing ? "PUT" : "POST", body: JSON.stringify(form) }); setEditing(null); setForm(empty); refresh(); }
  async function remove(id: number) { if (!window.confirm("Delete this notice?")) return; await adminRequest(`/admin/notices/${id}`, { method: "DELETE" }); refresh(); }
  return <Panel title="Notices" description="Manage the announcement ticker and current school notices." action={<Button onClick={() => { setEditing(null); setForm(empty); }}><Plus className="h-4 w-4" /> New notice</Button>}><div className="space-y-3">{content.notices.map((notice) => <div key={notice.id} className="flex items-center gap-3 rounded-2xl border border-slate-200 p-3"><p className={`flex-1 text-sm ${notice.enabled ? "text-slate-700" : "text-slate-400 line-through"}`}>{notice.text}</p><Button variant="muted" onClick={() => { setEditing(notice); setForm({ text: notice.text, enabled: notice.enabled, sortOrder: notice.sortOrder }); }}><Pencil className="h-4 w-4" /></Button><Button variant="danger" onClick={() => void remove(notice.id)}><Trash2 className="h-4 w-4" /></Button></div>)}</div><form onSubmit={save} className="mt-6 grid gap-4 border-t border-slate-100 pt-6"><TextField label={editing ? "Edit notice" : "New notice"} value={form.text} onChange={(value) => setForm({ ...form, text: value })} rows={3} /><label className="flex items-center gap-2 text-sm font-semibold text-slate-700"><input type="checkbox" checked={form.enabled} onChange={(event) => setForm({ ...form, enabled: event.target.checked })} className="h-4 w-4 accent-primary" /> Show this notice</label><div><Button type="submit"><Save className="h-4 w-4" /> {editing ? "Update notice" : "Publish notice"}</Button></div></form></Panel>;
}

function NewsManager({ content, refresh }: { content: ManagedContent; refresh: () => void }) {
  const empty = { titleHi: "", titleEn: "", date: new Date().toISOString().slice(0, 10), description: "", published: true };
  const [editing, setEditing] = useState<ManagedNews | null>(null);
  const [form, setForm] = useState(empty);
  async function save(event: FormEvent) { event.preventDefault(); await adminRequest(editing ? `/admin/news/${editing.id}` : "/admin/news", { method: editing ? "PUT" : "POST", body: JSON.stringify(form) }); setEditing(null); setForm(empty); refresh(); }
  async function remove(id: number) { if (!window.confirm("Delete this news item?")) return; await adminRequest(`/admin/news/${id}`, { method: "DELETE" }); refresh(); }
  return <Panel title="News & events" description="Publish school news, events and updates in Hindi and English." action={<Button onClick={() => { setEditing(null); setForm(empty); }}><Plus className="h-4 w-4" /> New update</Button>}><div className="space-y-3">{content.news.map((item) => <div key={item.id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 p-4"><div className="min-w-0 flex-1"><p className="font-semibold text-slate-800">{item.titleEn}</p><p className="text-sm text-slate-500">{item.date} · {item.published ? "Published" : "Draft"}</p></div><Button variant="muted" onClick={() => { setEditing(item); setForm({ titleHi: item.titleHi, titleEn: item.titleEn, date: item.date, description: item.description, published: item.published }); }}><Pencil className="h-4 w-4" /></Button><Button variant="danger" onClick={() => void remove(item.id)}><Trash2 className="h-4 w-4" /></Button></div>)}</div><form onSubmit={save} className="mt-6 grid gap-5 border-t border-slate-100 pt-6 md:grid-cols-2"><Field label="Title (English)" value={form.titleEn} onChange={(value) => setForm({ ...form, titleEn: value })} /><Field label="Title (Hindi)" value={form.titleHi} onChange={(value) => setForm({ ...form, titleHi: value })} /><Field label="Date" value={form.date} onChange={(value) => setForm({ ...form, date: value })} type="date" /><TextField label="Description" value={form.description} onChange={(value) => setForm({ ...form, description: value })} /><label className="flex items-center gap-2 text-sm font-semibold text-slate-700"><input type="checkbox" checked={form.published} onChange={(event) => setForm({ ...form, published: event.target.checked })} className="h-4 w-4 accent-primary" /> Publish this update</label><div className="md:col-span-2"><Button type="submit"><Save className="h-4 w-4" /> {editing ? "Update" : "Publish"}</Button></div></form></Panel>;
}

function EnquiriesManager({ content, refresh }: { content: ManagedContent; refresh: () => void }) {
  const [enquiries, setEnquiries] = useState<ManagedEnquiry[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { adminRequest<{ enquiries: ManagedEnquiry[] }>("/admin/enquiries").then((result) => setEnquiries(result.enquiries)).finally(() => setLoading(false)); }, [content]);
  async function update(id: number, status: string) { await adminRequest(`/admin/enquiries/${id}`, { method: "PUT", body: JSON.stringify({ status }) }); refresh(); const result = await adminRequest<{ enquiries: ManagedEnquiry[] }>("/admin/enquiries"); setEnquiries(result.enquiries); }
  return <Panel title="Contact & admission enquiries" description="Review messages received from parents and prospective students.">{loading ? <p className="text-sm text-slate-500">Loading enquiries…</p> : enquiries.length === 0 ? <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">No enquiries received yet.</div> : <div className="space-y-3">{enquiries.map((item) => <article key={item.id} className="rounded-2xl border border-slate-200 p-4"><div className="flex flex-wrap items-start justify-between gap-3"><div><span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-amber-700">{item.kind}</span><h3 className="mt-2 font-semibold text-slate-800">{item.name}</h3><p className="text-sm text-slate-500">{item.phone} {item.email && `· ${item.email}`}</p></div><select className={`${inputClass} w-auto`} value={item.status} onChange={(event) => void update(item.id, event.target.value)}><option value="new">New</option><option value="in-progress">In progress</option><option value="resolved">Resolved</option></select></div><p className="mt-3 text-sm leading-6 text-slate-600">{item.message}</p>{item.grade && <p className="mt-2 text-xs font-semibold text-primary">Class: {item.grade}</p>}<p className="mt-3 text-xs text-slate-400">{new Date(item.createdAt).toLocaleString()}</p></article>)}</div>}</Panel>;
}

function SettingsPanel() {
  return <div className="space-y-6"><Panel title="Settings" description="Manage operational details for the admin panel."><div className="grid gap-4 md:grid-cols-3"><div className="rounded-2xl bg-slate-50 p-5"><Settings className="h-5 w-5 text-primary" /><h3 className="mt-3 font-semibold text-slate-800">Website settings</h3><p className="mt-1 text-sm text-slate-500">Edit page titles and published content from Website pages.</p></div><div className="rounded-2xl bg-slate-50 p-5"><UserRound className="h-5 w-5 text-primary" /><h3 className="mt-3 font-semibold text-slate-800">Admin profile</h3><p className="mt-1 text-sm text-slate-500">Admin authentication is protected by secure HTTP-only sessions.</p></div><div className="rounded-2xl bg-slate-50 p-5"><Check className="h-5 w-5 text-emerald-600" /><h3 className="mt-3 font-semibold text-slate-800">Two-password login</h3><p className="mt-1 text-sm text-slate-500">Both ADMIN_PASSWORD and ADMIN_PASSWORD_2 are accepted. Configure them as Replit Secrets.</p></div></div></Panel><Panel title="Media library" description="All faculty and gallery uploads are stored in persistent App Storage and referenced securely by the website."><p className="text-sm leading-6 text-slate-600">Use the Faculty & Staff and Gallery sections to upload images. The Media Library is intentionally managed from the place where each asset is used, so replacing a teacher photo or gallery image remains simple and safe.</p></Panel></div>;
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const queryClient = useQueryClient();
  const [content, setContent] = useState<ManagedContent | null>(null);
  const [section, setSection] = useState<Section>("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [error, setError] = useState("");
  async function load() { try { setContent(await adminRequest<ManagedContent>("/admin/content")); } catch (err) { setError(err instanceof Error ? err.message : "Unable to load content."); } }
  useEffect(() => { void load(); }, []);
  function refresh() { void load(); void queryClient.invalidateQueries({ queryKey: contentQueryKey }); }
  if (!content) return <div className="flex min-h-screen items-center justify-center bg-slate-100 text-sm text-slate-500">{error || "Loading admin panel…"}</div>;
  const groups: Array<{ label: string; items: Array<[Section, string, typeof LayoutDashboard]> }> = [
    { label: "Website", items: [["school", "School details", BookOpen], ["pages", "Website pages", FileText], ["faculty", "Faculty & Staff", Users]] },
    { label: "Content", items: [["notices", "Notices", ClipboardList], ["news", "News & events", FileText], ["gallery", "Gallery", ImagePlus]] },
    { label: "Enquiries", items: [["enquiries", "Contact & admission", ClipboardList]] },
    { label: "Settings", items: [["settings", "Settings", Settings]] },
  ];
  const titles: Record<Section, string> = { dashboard: "Dashboard", school: "School details", pages: "Website pages", faculty: "Faculty & Staff", gallery: "Gallery", notices: "Notices", news: "News & events", enquiries: "Enquiries", settings: "Settings" };
  function navigate(next: Section) { setSection(next); setMobileOpen(false); }
  return <div className="min-h-screen bg-slate-100 text-slate-900"><aside className={`fixed inset-y-0 left-0 z-40 w-72 transform bg-primary text-white transition-transform lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}><div className="flex h-full flex-col p-5"><div className="flex items-center justify-between px-2"><div><p className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-300">SSPD SVM</p><h1 className="font-display text-xl font-bold">Admin Panel</h1></div><button className="rounded-lg p-2 text-white/70 hover:bg-white/10 lg:hidden" onClick={() => setMobileOpen(false)}><X className="h-5 w-5" /></button></div><button onClick={() => navigate("dashboard")} className={`mt-8 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold ${section === "dashboard" ? "bg-white text-primary" : "text-white/75 hover:bg-white/10"}`}><LayoutDashboard className="h-4 w-4" /> Dashboard</button><nav className="mt-6 flex-1 space-y-6 overflow-y-auto">{groups.map((group) => <div key={group.label}><p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">{group.label}</p><div className="space-y-1">{group.items.map(([value, label, Icon]) => <button key={value} onClick={() => navigate(value)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium ${section === value ? "bg-white/15 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"}`}><Icon className="h-4 w-4" />{label}</button>)}</div></div>)}</nav><button onClick={onLogout} className="flex items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold text-white/70 hover:bg-white/10 hover:text-white"><LogOut className="h-4 w-4" /> Log out</button></div></aside><div className="lg:pl-72"><header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur"><div className="flex items-center justify-between px-4 py-4 md:px-8"><div className="flex items-center gap-3"><button className="rounded-xl border border-slate-200 p-2 text-slate-600 lg:hidden" onClick={() => setMobileOpen(true)}><Menu className="h-5 w-5" /></button><div><p className="text-xs font-bold uppercase tracking-[0.15em] text-amber-600">Content management</p><h2 className="font-display text-2xl font-bold text-primary">{titles[section]}</h2></div></div><div className="flex items-center gap-2"><Link href="/" className="hidden rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 sm:block">View website</Link><button onClick={onLogout} className="rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50 lg:hidden"><LogOut className="h-4 w-4" /></button></div></div></header><main className="mx-auto max-w-7xl space-y-6 px-4 py-6 md:px-8 md:py-8">{section === "dashboard" && <DashboardHome content={content} setSection={navigate} />}{section === "school" && <SchoolEditor content={content} onSaved={(schoolInfo) => setContent({ ...content, schoolInfo })} />}{section === "pages" && <PageEditor content={content} refresh={refresh} />}{section === "faculty" && <FacultyManager content={content} refresh={refresh} />}{section === "gallery" && <GalleryManager content={content} refresh={refresh} />}{section === "notices" && <NoticesManager content={content} refresh={refresh} />}{section === "news" && <NewsManager content={content} refresh={refresh} />}{section === "enquiries" && <EnquiriesManager content={content} refresh={refresh} />}{section === "settings" && <SettingsPanel />}</main></div></div>;
}

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  useEffect(() => { adminRequest<{ authenticated: boolean }>("/admin/session").then((result) => setAuthenticated(result.authenticated)).catch(() => setAuthenticated(false)); }, []);
  if (authenticated === null) return <div className="flex min-h-screen items-center justify-center bg-slate-100 text-sm text-slate-500">Checking secure session…</div>;
  if (!authenticated) return <Login onLoggedIn={() => setAuthenticated(true)} />;
  return <Dashboard onLogout={async () => { await adminRequest("/admin/logout", { method: "POST" }); setAuthenticated(false); }} />;
}