import { useEffect, useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import JoditEditor from 'jodit-react';
import { FiPlus, FiEdit2, FiTrash2, FiExternalLink, FiEye, FiEyeOff, FiCopy } from 'react-icons/fi';
import client, { getAdminToken } from '../api/client';
import AdminLayout from '../components/AdminLayout';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import ImageUploader from '../components/ImageUploader';
import SeoFields, { EMPTY_SEO, SITE_URL, seoToForm, schemaError } from '../components/SeoFields';

const emptyForm = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  featured_image: '',
  show_hero: 1,
  status: 'draft',
  ...EMPTY_SEO
};

// "About Us / Our Story" -> "about-us/our-story"   (the server re-validates this)
const slugify = (v) =>
  String(v || '')
    .toLowerCase()
    .split('/')
    .map((seg) => seg.trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''))
    .filter(Boolean)
    .join('/');

export default function DynamicPages() {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [tab, setTab] = useState('content');
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [saving, setSaving] = useState(false);

  // Jodit fires onChange on every keystroke: keep the latest HTML in a ref (no re-render),
  // sync to state on blur, and always read the ref when saving.
  const contentRef = useRef('');
  const [editorKey, setEditorKey] = useState(0); // remount the editor when a different page is opened

  const joditConfig = useMemo(
    () => ({
      readonly: false,
      height: 480,
      placeholder: 'Start writing your page...',
      askBeforePasteHTML: false,
      defaultActionOnPaste: 'insert_clear_html',
      uploader: {
        url: `${client.defaults.baseURL}/upload/pages`,
        format: 'json',
        method: 'POST',
        headers: { Authorization: `Bearer ${getAdminToken()}` },
        filesVariableName: () => 'file',
        isSuccess: (resp) => !!resp?.success,
        getMessage: (resp) => resp?.message || '',
        process: (resp) => ({ files: resp?.url ? [resp.url] : [], path: '', baseurl: '', error: resp?.success ? 0 : 1, msg: resp?.message || '' }),
        defaultHandlerSuccess(data) {
          (data.files || []).forEach((url) => this.selection.insertImage(url, null, '100%'));
        }
      }
    }),
    []
  );

  const load = async () => {
    try {
      const res = await client.get('/pages');
      setPages(res.data.pages);
    } catch (e) {
      toast.error('Failed to load pages');
    }
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const openModal = (data, id) => {
    setForm(data);
    contentRef.current = data.content || '';
    setEditorKey((k) => k + 1);
    setEditId(id);
    setTab('content');
    setModal(true);
  };

  const openCreate = () => { setSlugTouched(false); openModal(emptyForm, null); };

  const openEdit = async (row) => {
    try {
      const res = await client.get(`/pages/${row.id}`);
      const p = res.data.page;
      setSlugTouched(true);
      openModal({ ...emptyForm, ...p, excerpt: p.excerpt || '', featured_image: p.featured_image || '', ...seoToForm(p), content: p.content || '' }, p.id);
    } catch (e) {
      toast.error('Failed to open page');
    }
  };

  const onTitle = (title) => setForm((p) => ({ ...p, title, slug: slugTouched ? p.slug : slugify(title) }));

  const save = async (statusOverride) => {
    const content = contentRef.current;
    if (!form.title.trim()) { setTab('content'); return toast.error('Title is required'); }
    if (!form.slug.trim()) { setTab('content'); return toast.error('Page URL is required'); }
    const err = schemaError(form.schema_json);
    if (err) { setTab('seo'); return toast.error(err); }

    const payload = {
      ...form,
      content,
      slug: slugify(form.slug),
      status: statusOverride || form.status,
      show_hero: form.show_hero ? 1 : 0
    };
    setSaving(true);
    try {
      if (editId) await client.put(`/pages/${editId}`, payload);
      else {
        const res = await client.post('/pages', payload);
        setEditId(res.data.id);
      }
      setForm((p) => ({ ...p, slug: payload.slug, status: payload.status, content }));
      toast.success(payload.status === 'published' ? 'Saved & published' : 'Saved as draft');
      load();
      if (!editId) setModal(false);
    } catch (e) {
      toast.error(e.response?.data?.message || 'Failed to save');
    }
    setSaving(false);
  };

  const toggleStatus = async (row) => {
    const next = row.status === 'published' ? 'draft' : 'published';
    try {
      await client.put(`/pages/${row.id}`, { status: next });
      toast.success(next === 'published' ? 'Page published' : 'Page unpublished');
      load();
    } catch (e) { toast.error('Failed to update status'); }
  };

  const remove = async (row) => {
    if (!confirm(`Delete "${row.title}"? Its URL will start returning 404.`)) return;
    try { await client.delete(`/pages/${row.id}`); toast.success('Page deleted'); load(); }
    catch (e) { toast.error(e.response?.data?.message || 'Failed to delete'); }
  };

  const copyUrl = (slug) => { navigator.clipboard?.writeText(`${SITE_URL}/${slug}`); toast.success('URL copied'); };

  return (
    <AdminLayout title="Dynamic Pages">
      <div className="flex items-center justify-between mb-4 gap-3">
        <p className="text-sm text-slate-500">Create new website pages with the editor. Published pages go live at the URL you choose and are added to the sitemap.</p>
        <button onClick={openCreate} className="btn-primary shrink-0"><FiPlus /> New Page</button>
      </div>

      <DataTable
        emptyText={loading ? 'Loading…' : 'No dynamic pages yet. Click "New Page" to create one.'}
        columns={[
          { key: 'title', label: 'Title', render: (r) => <span className="font-semibold text-slate-800">{r.title}</span> },
          {
            key: 'slug', label: 'URL',
            render: (r) => (
              <span className="inline-flex items-center gap-2">
                <span className="font-mono text-xs text-slate-600">/{r.slug}</span>
                <button title="Copy full URL" onClick={() => copyUrl(r.slug)} className="text-slate-400 hover:text-brand-600"><FiCopy /></button>
                {r.status === 'published' && <a title="Open live page" href={`${SITE_URL}/${r.slug}`} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-brand-600"><FiExternalLink /></a>}
              </span>
            )
          },
          { key: 'status', label: 'Status', render: (r) => <span className={`badge ${r.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>{r.status}</span> },
          { key: 'robots_index', label: 'Indexing', render: (r) => <span className={`badge ${Number(r.robots_index) ? 'bg-blue-50 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>{Number(r.robots_index) ? 'index' : 'noindex'}</span> },
          { key: 'updated_at', label: 'Updated', render: (r) => (r.updated_at ? new Date(r.updated_at.replace(' ', 'T')).toLocaleDateString('en-IN') : '—') }
        ]}
        rows={pages}
        actions={(row) => (
          <div className="flex gap-2 justify-end">
            <button title={row.status === 'published' ? 'Unpublish' : 'Publish'} onClick={() => toggleStatus(row)} className="btn-outline !px-2 !py-1">
              {row.status === 'published' ? <FiEyeOff /> : <FiEye />}
            </button>
            <button title="Edit" onClick={() => openEdit(row)} className="btn-outline !px-2 !py-1"><FiEdit2 /></button>
            <button title="Delete" onClick={() => remove(row)} className="btn-danger !px-2 !py-1"><FiTrash2 /></button>
          </div>
        )}
      />

      <Modal open={modal} onClose={() => setModal(false)} title={editId ? 'Edit Page' : 'New Page'} wide>
        <div className="flex gap-1 border-b mb-5">
          {[['content', 'Content & URL'], ['seo', 'SEO']].map(([k, label]) => (
            <button key={k} onClick={() => setTab(k)} className={`px-4 py-2 text-sm font-semibold -mb-px border-b-2 ${tab === k ? 'border-brand-600 text-brand-700' : 'border-transparent text-slate-500'}`}>{label}</button>
          ))}
        </div>

        {/* keep both tabs mounted so the editor never loses its content */}
        <div className={tab === 'content' ? 'grid gap-4' : 'hidden'}>
          <div><label className="label">Page Title</label><input className="input" value={form.title} onChange={(e) => onTitle(e.target.value)} placeholder="e.g. Stroke Rehabilitation Program" /></div>

          <div>
            <label className="label">Page URL</label>
            <div className="flex items-center rounded-lg border border-slate-300 overflow-hidden focus-within:ring-2 focus-within:ring-brand-500">
              <span className="px-3 py-2 bg-slate-50 text-slate-500 text-sm border-r border-slate-300 whitespace-nowrap">{SITE_URL.replace(/^https?:\/\//, '')}/</span>
              <input className="flex-1 px-3 py-2 text-sm outline-none font-mono" value={form.slug} onChange={(e) => { setSlugTouched(true); setForm({ ...form, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') }); }} onBlur={() => setForm((p) => ({ ...p, slug: slugify(p.slug) }))} placeholder="stroke-rehabilitation" />
            </div>
            <p className="text-xs text-slate-400 mt-1">Use <span className="font-mono">/</span> for sub-pages (e.g. <span className="font-mono">programs/stroke-rehab</span>). Changing the URL of a live page breaks old links.</p>
          </div>

          <div><label className="label">Short Summary <span className="normal-case font-normal text-slate-400">(shown under the title)</span></label><textarea className="input" rows={2} maxLength={500} value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} /></div>

          <div>
            <label className="label">Content</label>
            <JoditEditor
              key={editorKey}
              value={form.content}
              config={joditConfig}
              onChange={(html) => { contentRef.current = html; }}
              onBlur={(html) => { contentRef.current = html; setForm((p) => ({ ...p, content: html })); }}
            />
          </div>

          <div><label className="label">Featured Image</label><ImageUploader value={form.featured_image} onChange={(url) => setForm({ ...form, featured_image: url })} folder="pages" /></div>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!Number(form.show_hero)} onChange={(e) => setForm({ ...form, show_hero: e.target.checked ? 1 : 0 })} /> Show title banner at top of page</label>
            <div>
              <label className="label">Status</label>
              <select className="input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                <option value="draft">Draft (not visible on website)</option>
                <option value="published">Published (live)</option>
              </select>
            </div>
          </div>
        </div>

        <div className={tab === 'seo' ? '' : 'hidden'}>
          <SeoFields form={form} setForm={setForm} path={`/${slugify(form.slug)}`} fallbackTitle={form.title} fallbackDescription={form.excerpt} />
        </div>

        <div className="flex flex-wrap gap-3 mt-6">
          <button disabled={saving} onClick={() => save()} className="btn-primary flex-1 justify-center">{saving ? 'Saving…' : 'Save'}</button>
          {form.status !== 'published' && <button disabled={saving} onClick={() => save('published')} className="btn-outline flex-1 justify-center">Save & Publish</button>}
        </div>
      </Modal>
    </AdminLayout>
  );
}
