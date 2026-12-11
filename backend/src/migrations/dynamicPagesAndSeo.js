// ============================================================
// Migration: Dynamic Pages + Page SEO tables
// Run ONCE on the live DB (idempotent, safe to re-run):
//   npm run migrate:pages
// ============================================================
require('dotenv').config();
const pool = require('../config/db');
const { ensureTables } = require('./pagesSchema');

(async () => {
  try {
    await ensureTables(pool);
    console.log('✅ dynamic_pages + page_seo tables ready');
  } catch (e) {
    console.error('❌ Migration failed:', e.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
})();
