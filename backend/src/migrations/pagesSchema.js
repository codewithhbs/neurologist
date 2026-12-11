// Table definitions for Dynamic Pages + Page SEO.
// Used by the migration script AND by the SEO seed, so both are always in sync with schema.sql.
const { SEO_COLUMNS_SQL } = require('../utils/seoFields');

const DYNAMIC_PAGES_SQL = `
CREATE TABLE IF NOT EXISTS dynamic_pages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(300) NOT NULL UNIQUE,            -- URL path without leading slash, e.g. "pregnancy-care" or "about/our-story"
  excerpt VARCHAR(500) NULL,
  content LONGTEXT NULL,                          -- HTML from Jodit editor
  featured_image VARCHAR(500) NULL,
  show_hero TINYINT(1) NOT NULL DEFAULT 1,        -- show title banner on top of the page
  status ENUM('draft','published') NOT NULL DEFAULT 'draft',
  published_at DATETIME NULL,
  ${SEO_COLUMNS_SQL},
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_dynamic_pages_status (status)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`;

const PAGE_SEO_SQL = `
CREATE TABLE IF NOT EXISTS page_seo (
  id INT AUTO_INCREMENT PRIMARY KEY,
  path VARCHAR(300) NOT NULL UNIQUE,              -- "/" , "/about" , "/blog" ...
  name VARCHAR(150) NOT NULL,                     -- human label shown in admin
  is_system TINYINT(1) NOT NULL DEFAULT 0,        -- 1 = built-in website page (cannot be deleted)
  ${SEO_COLUMNS_SQL},
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`;

async function ensureTables(pool) {
  await pool.query(DYNAMIC_PAGES_SQL);
  await pool.query(PAGE_SEO_SQL);
}

module.exports = { DYNAMIC_PAGES_SQL, PAGE_SEO_SQL, ensureTables };
