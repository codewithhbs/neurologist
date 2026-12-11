const pool = require('../config/db');
const { makeSlug } = require('../utils/helpers');
const { pickSeo, shapeSeoRow } = require('../utils/seoFields');

// First URL segments owned by the Next.js app / infrastructure. A dynamic page can never use them.
const RESERVED_SEGMENTS = new Set([
  'api', 'admin', 'about', 'doctors', 'services', 'blog', 'offers', 'reviews', 'contact',
  'appointment', 'login', 'profile', 'terms', 'privacy-policy', 'sitemap.xml', 'robots.txt',
  '_next', 'uploads', 'static', 'favicon.ico'
]);

const MAX_DEPTH = 4;

const httpError = (status, message) => Object.assign(new Error(message), { status });

const handle = (fn) => async (req, res) => {
  try {
    await fn(req, res);
  } catch (err) {
    if (err.status) return res.status(err.status).json({ success: false, message: err.message });
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ success: false, message: 'This URL is already used by another page' });
    console.error('[pages]', err);
    res.status(500).json({ success: false, message: 'Something went wrong' });
  }
};

/** "/About Us/Our Story/" -> "about-us/our-story". Throws 400 when unusable. */
function normalizeSlug(input) {
  const segments = String(input || '')
    .split('/')
    .map((s) => makeSlug(s.trim()))
    .filter(Boolean);
  if (segments.length === 0) throw httpError(400, 'Page URL is required');
  if (segments.length > MAX_DEPTH) throw httpError(400, `Page URL can have at most ${MAX_DEPTH} levels`);
  if (RESERVED_SEGMENTS.has(segments[0])) {
    throw httpError(400, `"/${segments[0]}" is reserved by the website. Choose a different URL`);
  }
  return segments.join('/');
}

async function assertSlugFree(slug, ignoreId = null) {
  const [dup] = await pool.query('SELECT id FROM dynamic_pages WHERE slug = ? AND id <> ?', [slug, ignoreId || 0]);
  if (dup.length) throw httpError(409, 'This URL is already used by another page');
  const [sys] = await pool.query('SELECT id FROM page_seo WHERE path = ?', [`/${slug}`]);
  if (sys.length) throw httpError(409, 'This URL is already used by a built-in website page');
}

const LIST_COLUMNS = `id, title, slug, excerpt, featured_image, status, published_at, robots_index,
  sitemap_include, meta_title, meta_description, created_at, updated_at`;

// ======================================================================
// PUBLIC
// ======================================================================

// GET /api/pages   -> every published page (used by sitemap)
exports.listPublished = handle(async (req, res) => {
  const [rows] = await pool.query(
    `SELECT slug, title, published_at, updated_at, robots_index, sitemap_include, sitemap_changefreq, sitemap_priority
       FROM dynamic_pages WHERE status = 'published' ORDER BY id DESC`
  );
  res.json({ success: true, pages: rows });
});

// GET /api/pages/by-path?path=about/our-story   (published only)
exports.getPublishedByPath = handle(async (req, res) => {
  const slug = String(req.query.path || '').split('/').filter(Boolean).join('/').toLowerCase();
  if (!slug) return res.status(404).json({ success: false, message: 'Page not found' });
  const [rows] = await pool.query(`SELECT * FROM dynamic_pages WHERE slug = ? AND status = 'published' LIMIT 1`, [slug]);
  if (!rows.length) return res.status(404).json({ success: false, message: 'Page not found' });
  res.json({ success: true, page: shapeSeoRow(rows[0]) });
});

// GET /api/page-seo            -> all rows (sitemap)
// GET /api/page-seo?path=/about -> one row
exports.getPageSeo = handle(async (req, res) => {
  if (req.query.path !== undefined) {
    let p = '/' + String(req.query.path).split('/').filter(Boolean).join('/');
    if (p.length > 1) p = p.toLowerCase();
    const [rows] = await pool.query('SELECT * FROM page_seo WHERE path = ? LIMIT 1', [p]);
    return res.json({ success: true, seo: rows.length ? shapeSeoRow(rows[0]) : null });
  }
  const [rows] = await pool.query('SELECT * FROM page_seo ORDER BY is_system DESC, path ASC');
  res.json({ success: true, pages: rows.map(shapeSeoRow) });
});

// ======================================================================
// ADMIN - dynamic pages
// ======================================================================

exports.adminListPages = handle(async (req, res) => {
  const [rows] = await pool.query(`SELECT ${LIST_COLUMNS} FROM dynamic_pages ORDER BY updated_at DESC, id DESC`);
  res.json({ success: true, pages: rows });
});

exports.adminGetPage = handle(async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM dynamic_pages WHERE id = ?', [req.params.id]);
  if (!rows.length) throw httpError(404, 'Page not found');
  res.json({ success: true, page: shapeSeoRow(rows[0]) });
});

function pickPageBody(body, { partial }) {
  const out = {};
  const has = (k) => Object.prototype.hasOwnProperty.call(body, k);

  if (!partial || has('title')) {
    const title = String(body.title || '').trim();
    if (!title) throw httpError(400, 'Title is required');
    out.title = title.slice(0, 255);
  }
  if (!partial || has('excerpt')) out.excerpt = body.excerpt ? String(body.excerpt).trim().slice(0, 500) : null;
  if (!partial || has('content')) out.content = body.content || '';
  if (!partial || has('featured_image')) out.featured_image = body.featured_image ? String(body.featured_image).trim().slice(0, 500) : null;
  if (!partial || has('show_hero')) out.show_hero = has('show_hero') ? (body.show_hero ? 1 : 0) : 1;
  if (!partial || has('status')) out.status = body.status === 'published' ? 'published' : 'draft';

  return { ...out, ...pickSeo(body, { partial }) };
}

exports.createPage = handle(async (req, res) => {
  const data = pickPageBody(req.body, { partial: false });
  data.slug = normalizeSlug(req.body.slug || data.title);
  await assertSlugFree(data.slug);
  data.published_at = data.status === 'published' ? new Date() : null;

  const keys = Object.keys(data);
  const [result] = await pool.query(
    `INSERT INTO dynamic_pages (${keys.join(', ')}) VALUES (${keys.map(() => '?').join(', ')})`,
    keys.map((k) => data[k])
  );
  res.status(201).json({ success: true, id: result.insertId, slug: data.slug });
});

exports.updatePage = handle(async (req, res) => {
  const [existing] = await pool.query('SELECT id, status, published_at FROM dynamic_pages WHERE id = ?', [req.params.id]);
  if (!existing.length) throw httpError(404, 'Page not found');

  const data = pickPageBody(req.body, { partial: true });
  if (Object.prototype.hasOwnProperty.call(req.body, 'slug')) {
    data.slug = normalizeSlug(req.body.slug);
    await assertSlugFree(data.slug, existing[0].id);
  }
  // first time it goes live -> stamp the publish date; unpublishing keeps the original date
  if (data.status === 'published' && !existing[0].published_at) data.published_at = new Date();

  const keys = Object.keys(data);
  if (!keys.length) throw httpError(400, 'No fields to update');
  await pool.query(`UPDATE dynamic_pages SET ${keys.map((k) => `${k} = ?`).join(', ')} WHERE id = ?`, [
    ...keys.map((k) => data[k]),
    existing[0].id
  ]);
  res.json({ success: true, message: 'Page saved', slug: data.slug });
});

exports.deletePage = handle(async (req, res) => {
  await pool.query('DELETE FROM dynamic_pages WHERE id = ?', [req.params.id]);
  res.json({ success: true, message: 'Page deleted' });
});

// ======================================================================
// ADMIN - SEO of built-in website pages
// ======================================================================

exports.adminListPageSeo = handle(async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM page_seo ORDER BY is_system DESC, path ASC');
  res.json({ success: true, pages: rows.map(shapeSeoRow) });
});

function normalizePath(input) {
  const raw = String(input || '').trim();
  if (!raw) throw httpError(400, 'Path is required');
  if (/^https?:\/\//i.test(raw)) throw httpError(400, 'Enter a path like /about, not a full URL');
  const p = '/' + raw.split('/').filter(Boolean).join('/');
  return p.length > 1 ? p.toLowerCase() : p;
}

exports.createPageSeo = handle(async (req, res) => {
  const name = String(req.body.name || '').trim();
  if (!name) throw httpError(400, 'Name is required');
  const path = normalizePath(req.body.path);
  const data = { path, name: name.slice(0, 150), is_system: 0, ...pickSeo(req.body, { partial: false }) };
  const keys = Object.keys(data);
  const [result] = await pool.query(
    `INSERT INTO page_seo (${keys.join(', ')}) VALUES (${keys.map(() => '?').join(', ')})`,
    keys.map((k) => data[k])
  );
  res.status(201).json({ success: true, id: result.insertId });
});

exports.updatePageSeo = handle(async (req, res) => {
  const [existing] = await pool.query('SELECT id, is_system FROM page_seo WHERE id = ?', [req.params.id]);
  if (!existing.length) throw httpError(404, 'Page not found');

  const data = pickSeo(req.body, { partial: true });
  if (Object.prototype.hasOwnProperty.call(req.body, 'name')) {
    const name = String(req.body.name || '').trim();
    if (!name) throw httpError(400, 'Name is required');
    data.name = name.slice(0, 150);
  }
  // path of a built-in page is fixed (the website route exists in code); custom rows can be renamed
  if (!existing[0].is_system && Object.prototype.hasOwnProperty.call(req.body, 'path')) {
    data.path = normalizePath(req.body.path);
  }

  const keys = Object.keys(data);
  if (!keys.length) throw httpError(400, 'No fields to update');
  await pool.query(`UPDATE page_seo SET ${keys.map((k) => `${k} = ?`).join(', ')} WHERE id = ?`, [
    ...keys.map((k) => data[k]),
    existing[0].id
  ]);
  res.json({ success: true, message: 'SEO saved' });
});

exports.deletePageSeo = handle(async (req, res) => {
  const [existing] = await pool.query('SELECT is_system FROM page_seo WHERE id = ?', [req.params.id]);
  if (!existing.length) throw httpError(404, 'Page not found');
  if (existing[0].is_system) throw httpError(400, 'Built-in pages cannot be deleted. Reset their SEO instead');
  await pool.query('DELETE FROM page_seo WHERE id = ?', [req.params.id]);
  res.json({ success: true, message: 'Deleted' });
});
