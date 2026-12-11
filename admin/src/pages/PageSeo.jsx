import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FiEdit2, FiPlus, FiTrash2, FiExternalLink } from 'react-icons/fi';
import client from '../api/client';
import AdminLayout from '../components/AdminLayout';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import SeoFields, { EMPTY_SEO, SITE_URL, seoToForm, schemaError } from '../components/SeoFields';

const emptyForm = { name: '', path: '', is_system: 0, ...EMPTY_SEO };

// quick health check shown in the table
function issues(r) {
  const out = [];
  const t = (r.meta_title || '').length;
  const d = (r.meta_description || '').length;
  if (!t) out.push('no title'); else if (t > 70) out.push('title long');
  if (!d) out.push('no description'); else if (d > 170) out.push('description long');
  if (!r.canonical_url) out.push('no canonical');
  return out;
}

export default function PageSeo() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try { const res = await client.get('/page-seo'); setRows(res.data.pages); }
    catch (e) { toast.error('Failed to load SEO pages'); }
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const openCreate = () => { setForm(emptyForm); setEditId(null); setModal(true); };
  const openEdit = (r) => { setForm({ ...emptyForm, name: r.name, path: r.path, is_system: r.is_system, ...seoToForm(r) }); setEditId(r.id); setModal(true); };

  const save = async () => {
    if (!form.name.trim()) return toast.error('Name is required');
    if (!form.path.trim()) return toast.error('Path is required');
    const err = schemaError(form.schema_json);
    if (err) return toast.error(err);
    setSaving(true);
    try {
      if (editId) await client.put(`/page-seo/${editId}`, form);
      else await client.post('/page-seo', form);
      toast.success('SEO saved');
      setModal(false);
      load();
    } catch (e) { toast.error(e.response?.data?.message || 'Failed to save'); }
    setSaving(false);
  };

  const remove = async (r) => {
    if (!confirm(`Delete SEO entry for ${r.path}?`)) return;
    try { await client.delete(`/page-seo/${r.id}`); toast.success('Deleted'); load(); }
    catch (e) { toast.error(e.response?.data?.message || 'Failed to delete'); }
  };

  return (
    <AdminLayout title="Page SEO">
      <div className="flex items-center justify-between mb-4 gap-3">
        <p className="text-sm text-slate-500">Meta tags, canonical, robots, social cards, schema and sitemap settings for every built-in page. Changes appear on the website within about a minute.</p>
        <button onClick={openCreate} className="btn-primary shrink-0"><FiPlus /> Add Custom Path</button>
      </div>

      <DataTable
        emptyText={loading ? 'Loading…' : 'No SEO rows yet. Run "npm run seed:seo" in the backend to create them.'}
        columns={[
          { key: 'name', label: 'Page', render: (r) => <span className="font-semibold text-slate-800">{r.name}</span> },
          { key: 'path', label: 'Path', render: (r) => <a href={`${SITE_URL}${r.path}`} target="_blank" rel="noreferrer" className="font-mono text-xs text-brand-700 inline-flex items-center gap-1">{r.path}<FiExternalLink /></a> },
          { key: 'meta_title', label: 'Meta Title', render: (r) => <span className="block max-w-xs truncate text-slate-600" title={r.meta_title}>{r.meta_title || '—'}</span> },
          { key: 'robots_index', label: 'Indexing', render: (r) => <span className={`badge ${Number(r.robots_index) ? 'bg-blue-50 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>{Number(r.robots_index) ? 'index' : 'noindex'}</span> },
          { key: 'sitemap_include', label: 'Sitemap', render: (r) => <span className={`badge ${Number(r.sitemap_include) && Number(r.robots_index) ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>{Number(r.sitemap_include) && Number(r.robots_index) ? 'yes' : 'no'}</span> },
          { key: 'issues', label: 'Check', render: (r) => { const i = issues(r); return i.length ? <span className="text-xs text-amber-600">{i.join(', ')}</span> : <span className="text-xs text-green-600">OK</span>; } }
        ]}
        rows={rows}
        actions={(r) => (
          <div className="flex gap-2 justify-end">
            <button title="Edit SEO" onClick={() => openEdit(r)} className="btn-outline !px-2 !py-1"><FiEdit2 /></button>
            {!Number(r.is_system) && <button title="Delete" onClick={() => remove(r)} className="btn-danger !px-2 !py-1"><FiTrash2 /></button>}
          </div>
        )}
      />

      <Modal open={modal} onClose={() => setModal(false)} title={editId ? `SEO — ${form.name}` : 'Add Custom Path'} wide>
        <div className="grid sm:grid-cols-2 gap-4 mb-5">
          <div><label className="label">Name</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Careers" /></div>
          <div>
            <label className="label">Path</label>
            <input className="input font-mono" disabled={!!Number(form.is_system)} value={form.path} onChange={(e) => setForm({ ...form, path: e.target.value })} placeholder="/careers" />
            {!!Number(form.is_system) && <p className="text-xs text-slate-400 mt-1">Built-in page, path is fixed.</p>}
          </div>
        </div>
        <SeoFields form={form} setForm={setForm} path={form.path ? (form.path.startsWith('/') ? form.path : `/${form.path}`) : '/'} fallbackTitle={form.name} />
        <button disabled={saving} onClick={save} className="btn-primary w-full mt-6 justify-center">{saving ? 'Saving…' : 'Save SEO'}</button>
      </Modal>
    </AdminLayout>
  );
}
