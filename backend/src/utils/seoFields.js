// Shared SEO column definitions used by BOTH `dynamic_pages` and `page_seo`.
// One whitelist = no SQL injection through column names, and one place to add a new SEO field.

const SEO_STRING_FIELDS = {
  meta_title: 255,
  meta_description: 500,
  meta_keywords: 500,
  canonical_url: 500,
  og_title: 255,
  og_description: 500,
  og_image: 500,
  og_type: 30,
  twitter_card: 30,
  twitter_title: 255,
  twitter_description: 500,
  twitter_image: 500,
  sitemap_changefreq: 20
};

const SEO_BOOL_FIELDS = ['robots_index', 'robots_follow', 'sitemap_include'];

const OG_TYPES = ['website', 'article', 'profile', 'product', 'book'];
const TWITTER_CARDS = ['summary', 'summary_large_image'];
const CHANGEFREQS = ['always', 'hourly', 'daily', 'weekly', 'monthly', 'yearly', 'never'];

const SEO_DEFAULTS = {
  robots_index: 1,
  robots_follow: 1,
  og_type: 'website',
  twitter_card: 'summary_large_image',
  sitemap_include: 1,
  sitemap_changefreq: 'monthly',
  sitemap_priority: 0.5
};

// SQL fragment shared by both CREATE TABLE statements.
const SEO_COLUMNS_SQL = `
  meta_title VARCHAR(255) NULL,
  meta_description VARCHAR(500) NULL,
  meta_keywords VARCHAR(500) NULL,
  canonical_url VARCHAR(500) NULL,
  robots_index TINYINT(1) NOT NULL DEFAULT 1,
  robots_follow TINYINT(1) NOT NULL DEFAULT 1,
  og_title VARCHAR(255) NULL,
  og_description VARCHAR(500) NULL,
  og_image VARCHAR(500) NULL,
  og_type VARCHAR(30) NOT NULL DEFAULT 'website',
  twitter_card VARCHAR(30) NOT NULL DEFAULT 'summary_large_image',
  twitter_title VARCHAR(255) NULL,
  twitter_description VARCHAR(500) NULL,
  twitter_image VARCHAR(500) NULL,
  schema_json LONGTEXT NULL,
  sitemap_include TINYINT(1) NOT NULL DEFAULT 1,
  sitemap_changefreq VARCHAR(20) NOT NULL DEFAULT 'monthly',
  sitemap_priority DECIMAL(2,1) NOT NULL DEFAULT 0.5`;

const clean = (v) => (v === undefined || v === null ? null : String(v).trim() || null);

/**
 * Pull + validate SEO fields out of a request body.
 * partial=true  -> only keys present in body are returned (UPDATE)
 * partial=false -> every key returned, defaults filled in (INSERT)
 * Throws Error with .status = 400 on invalid input.
 */
function pickSeo(body = {}, { partial = false } = {}) {
  const out = {};
  const has = (k) => Object.prototype.hasOwnProperty.call(body, k);

  for (const [key, max] of Object.entries(SEO_STRING_FIELDS)) {
    if (partial && !has(key)) continue;
    let v = clean(body[key]);
    if (v && v.length > max) v = v.slice(0, max);
    out[key] = v;
  }

  for (const key of SEO_BOOL_FIELDS) {
    if (partial && !has(key)) continue;
    out[key] = has(key) ? (body[key] === true || body[key] === 1 || body[key] === '1' || body[key] === 'true' ? 1 : 0) : SEO_DEFAULTS[key];
  }

  if (!partial || has('og_type')) out.og_type = OG_TYPES.includes(out.og_type) ? out.og_type : SEO_DEFAULTS.og_type;
  if (!partial || has('twitter_card')) out.twitter_card = TWITTER_CARDS.includes(out.twitter_card) ? out.twitter_card : SEO_DEFAULTS.twitter_card;
  if (!partial || has('sitemap_changefreq')) out.sitemap_changefreq = CHANGEFREQS.includes(out.sitemap_changefreq) ? out.sitemap_changefreq : SEO_DEFAULTS.sitemap_changefreq;

  if (!partial || has('sitemap_priority')) {
    let p = parseFloat(body.sitemap_priority);
    if (Number.isNaN(p)) p = SEO_DEFAULTS.sitemap_priority;
    out.sitemap_priority = Math.min(1, Math.max(0, Math.round(p * 10) / 10));
  }

  if (!partial || has('schema_json')) {
    const raw = body.schema_json;
    if (raw === undefined || raw === null || raw === '' ) {
      out.schema_json = null;
    } else {
      let parsed = raw;
      if (typeof raw === 'string') {
        try { parsed = JSON.parse(raw); } catch (e) {
          const err = new Error('Schema JSON-LD is not valid JSON');
          err.status = 400;
          throw err;
        }
      }
      out.schema_json = JSON.stringify(parsed);
    }
  }

  return out;
}

/** Make a DB row API-friendly: parse schema_json, cast tinyints to booleans-friendly numbers. */
function shapeSeoRow(row) {
  if (!row) return row;
  const r = { ...row };
  if (typeof r.schema_json === 'string' && r.schema_json) {
    try { r.schema_json = JSON.parse(r.schema_json); } catch (_) { r.schema_json = null; }
  }
  return r;
}

module.exports = {
  SEO_STRING_FIELDS,
  SEO_BOOL_FIELDS,
  SEO_DEFAULTS,
  SEO_COLUMNS_SQL,
  OG_TYPES,
  TWITTER_CARDS,
  CHANGEFREQS,
  pickSeo,
  shapeSeoRow
};
