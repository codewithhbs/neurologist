import { useMemo } from 'react';
import ImageUploadField from './ImageUploadField';

export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://drneerajkumarneurologist.com').replace(/\/+$/, '');

export const EMPTY_SEO = {
  meta_title: '',
  meta_description: '',
  meta_keywords: '',
  canonical_url: '',
  robots_index: 1,
  robots_follow: 1,
  og_title: '',
  og_description: '',
  og_image: '',
  og_type: 'website',
  twitter_card: 'summary_large_image',
  twitter_title: '',
  twitter_description: '',
  twitter_image: '',
  schema_json: '',
  sitemap_include: 1,
  sitemap_changefreq: 'monthly',
  sitemap_priority: 0.5
};

/** API row -> form state (schema_json object -> pretty string, nulls -> ''). */
export function seoToForm(row = {}) {
  const f = { ...EMPTY_SEO };
  Object.keys(EMPTY_SEO).forEach((k) => {
    if (row[k] !== undefined && row[k] !== null) f[k] = row[k];
  });
  f.schema_json = row.schema_json ? (typeof row.schema_json === 'string' ? row.schema_json : JSON.stringify(row.schema_json, null, 2)) : '';
  return f;
}

/** Returns an error message when the JSON-LD box has invalid JSON, else ''. */
export function schemaError(text) {
  if (!text || !String(text).trim()) return '';
  try { JSON.parse(text); return ''; } catch (e) { return 'Invalid JSON: ' + e.message; }
}

const Counter = ({ value = '', min, max }) => {
  const n = (value || '').length;
  const ok = n >= min && n <= max;
  return (
    <span className={`text-[11px] font-semibold ${n === 0 ? 'text-slate-400' : ok ? 'text-green-600' : 'text-amber-600'}`}>
      {n}/{max} {n > 0 && !ok && (n < min ? '(too short)' : '(too long)')}
    </span>
  );
};

const Section = ({ title, hint, children }) => (
  <div className="border border-slate-200 rounded-xl p-4">
    <h4 className="font-bold text-slate-900 text-sm">{title}</h4>
    {hint && <p className="text-xs text-slate-500 mb-3">{hint}</p>}
    <div className="grid gap-4 mt-3">{children}</div>
  </div>
);

const Check = ({ checked, onChange, label, hint }) => (
  <label className="flex items-start gap-2 text-sm cursor-pointer">
    <input type="checkbox" className="mt-1" checked={!!Number(checked)} onChange={(e) => onChange(e.target.checked ? 1 : 0)} />
    <span>{label}{hint && <span className="block text-xs text-slate-400">{hint}</span>}</span>
  </label>
);

/**
 * Shared SEO editor for Dynamic Pages and built-in Page SEO.
 *   form / setForm : state object containing the EMPTY_SEO keys
 *   path           : "/about"  (used for the preview + canonical placeholder)
 *   fallbackTitle / fallbackDescription : shown in the preview while the fields are empty
 */
export default function SeoFields({ form, setForm, path = '/', fallbackTitle = '', fallbackDescription = '' }) {
  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const fullUrl = `${SITE_URL}${path === '/' ? '' : path}`;
  const canonicalShown = form.canonical_url || fullUrl;
  const jsonErr = schemaError(form.schema_json);

  const previewTitle = form.meta_title || fallbackTitle || 'Page title';
  const previewDesc = form.meta_description || fallbackDescription || 'Add a meta description so Google shows a useful snippet for this page.';

  const templates = useMemo(() => ({
    WebPage: {
      '@context': 'https://schema.org', '@type': 'WebPage',
      name: form.meta_title || fallbackTitle, description: form.meta_description || fallbackDescription, url: canonicalShown
    },
    Article: {
      '@context': 'https://schema.org', '@type': 'Article',
      headline: form.meta_title || fallbackTitle, description: form.meta_description || fallbackDescription,
      image: form.og_image || undefined, mainEntityOfPage: canonicalShown,
      author: { '@type': 'Organization', name: 'Neurocare Clinic' }
    },
    FAQPage: {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: [{ '@type': 'Question', name: 'Your question here?', acceptedAnswer: { '@type': 'Answer', text: 'Your answer here.' } }]
    }
  }), [form.meta_title, form.meta_description, form.og_image, fallbackTitle, fallbackDescription, canonicalShown]);

  return (
    <div className="grid gap-5">
      {/* Google preview */}
      <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
        <p className="text-[11px] uppercase tracking-wide font-semibold text-slate-400 mb-2">Google preview</p>
        <p className="text-xs text-slate-600 truncate">{canonicalShown}</p>
        <p className="text-lg text-[#1a0dab] leading-snug line-clamp-1">{previewTitle}</p>
        <p className="text-sm text-slate-600 line-clamp-2">{previewDesc}</p>
      </div>

      <Section title="Basic SEO" hint="The title is used exactly as typed — it is not suffixed with the clinic name.">
        <div>
          <div className="flex justify-between"><label className="label">Meta Title</label><Counter value={form.meta_title} min={30} max={60} /></div>
          <input className="input" value={form.meta_title} onChange={(e) => set('meta_title', e.target.value)} placeholder={fallbackTitle} />
        </div>
        <div>
          <div className="flex justify-between"><label className="label">Meta Description</label><Counter value={form.meta_description} min={70} max={160} /></div>
          <textarea className="input" rows={3} value={form.meta_description} onChange={(e) => set('meta_description', e.target.value)} placeholder={fallbackDescription} />
        </div>
        <div>
          <label className="label">Meta Keywords <span className="normal-case font-normal text-slate-400">(comma separated)</span></label>
          <input className="input" value={form.meta_keywords} onChange={(e) => set('meta_keywords', e.target.value)} placeholder="neurologist in delhi, migraine treatment" />
        </div>
        <div>
          <label className="label">Canonical URL</label>
          <input className="input" value={form.canonical_url} onChange={(e) => set('canonical_url', e.target.value)} placeholder={fullUrl} />
          <p className="text-xs text-slate-400 mt-1">Leave blank to use <span className="font-mono">{fullUrl}</span></p>
        </div>
      </Section>

      <Section title="Search engine rules">
        <div className="grid sm:grid-cols-2 gap-4">
          <Check checked={form.robots_index} onChange={(v) => set('robots_index', v)} label="Allow indexing (index)" hint="Untick = noindex, page hidden from Google" />
          <Check checked={form.robots_follow} onChange={(v) => set('robots_follow', v)} label="Follow links (follow)" hint="Untick = nofollow" />
        </div>
        {!Number(form.robots_index) && <p className="text-xs text-amber-600">This page will carry a noindex tag and is removed from the sitemap.</p>}
      </Section>

      <Section title="Open Graph (Facebook, WhatsApp, LinkedIn)" hint="Blank fields fall back to the meta title / description.">
        <div className="grid sm:grid-cols-2 gap-4">
          <div><label className="label">OG Title</label><input className="input" value={form.og_title} onChange={(e) => set('og_title', e.target.value)} /></div>
          <div>
            <label className="label">OG Type</label>
            <select className="input" value={form.og_type} onChange={(e) => set('og_type', e.target.value)}>
              {['website', 'article', 'profile', 'product', 'book'].map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
        </div>
        <div><label className="label">OG Description</label><textarea className="input" rows={2} value={form.og_description} onChange={(e) => set('og_description', e.target.value)} /></div>
        <ImageUploadField label="OG Image (1200×630 recommended)" value={form.og_image} onChange={(v) => set('og_image', v)} folder="seo" />
      </Section>

      <Section title="Twitter / X card" hint="Blank fields fall back to the Open Graph values.">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Card Type</label>
            <select className="input" value={form.twitter_card} onChange={(e) => set('twitter_card', e.target.value)}>
              <option value="summary_large_image">summary_large_image</option>
              <option value="summary">summary</option>
            </select>
          </div>
          <div><label className="label">Twitter Title</label><input className="input" value={form.twitter_title} onChange={(e) => set('twitter_title', e.target.value)} /></div>
        </div>
        <div><label className="label">Twitter Description</label><textarea className="input" rows={2} value={form.twitter_description} onChange={(e) => set('twitter_description', e.target.value)} /></div>
        <ImageUploadField label="Twitter Image" value={form.twitter_image} onChange={(v) => set('twitter_image', v)} folder="seo" />
      </Section>

      <Section title="Structured data (JSON-LD)" hint="Optional. Paste a schema.org object (or an array of them). Leave blank for the default.">
        <div className="flex flex-wrap gap-2">
          {Object.keys(templates).map((t) => (
            <button key={t} type="button" className="btn-outline !py-1 !px-3 text-xs" onClick={() => set('schema_json', JSON.stringify(templates[t], null, 2))}>
              Insert {t}
            </button>
          ))}
          {form.schema_json && <button type="button" className="btn-outline !py-1 !px-3 text-xs" onClick={() => set('schema_json', '')}>Clear</button>}
        </div>
        <textarea className={`input font-mono text-xs ${jsonErr ? '!border-red-400' : ''}`} rows={8} value={form.schema_json} onChange={(e) => set('schema_json', e.target.value)} placeholder='{"@context":"https://schema.org","@type":"WebPage"}' />
        {jsonErr && <p className="text-xs text-red-600">{jsonErr}</p>}
      </Section>

      <Section title="Sitemap">
        <div className="grid sm:grid-cols-3 gap-4 items-end">
          <Check checked={form.sitemap_include} onChange={(v) => set('sitemap_include', v)} label="Include in sitemap.xml" />
          <div>
            <label className="label">Change frequency</label>
            <select className="input" value={form.sitemap_changefreq} onChange={(e) => set('sitemap_changefreq', e.target.value)}>
              {['always', 'hourly', 'daily', 'weekly', 'monthly', 'yearly', 'never'].map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Priority (0 – 1)</label>
            <input type="number" min="0" max="1" step="0.1" className="input" value={form.sitemap_priority} onChange={(e) => set('sitemap_priority', e.target.value)} />
          </div>
        </div>
      </Section>
    </div>
  );
}
