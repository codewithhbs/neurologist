/* eslint-disable no-console */
// ============================================================
// Seed SEO (meta + canonical + robots + OG + Twitter + JSON-LD + sitemap)
// for every built-in website page.
//
//   npm run seed:seo            -> inserts missing pages, never touches rows the admin already edited
//   npm run seed:seo -- --force -> overwrites ALL built-in rows back to these defaults
//
// Set SITE_URL in .env to the live website origin BEFORE running, e.g.
//   SITE_URL=https://drneerajkumarneurologist.com
// ============================================================
require('dotenv').config();
const pool = require('./config/db');
const { ensureTables } = require('./migrations/pagesSchema');

const SITE_URL = (process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || 'https://drneerajkumarneurologist.com').replace(/\/+$/, '');
const BRAND = 'Neurocare Clinic';
const FORCE = process.argv.includes('--force');

const abs = (path) => (path === '/' ? SITE_URL : `${SITE_URL}${path}`);

const webPage = (name, path, description, type = 'WebPage') => ({
  '@context': 'https://schema.org',
  '@type': type,
  name,
  url: abs(path),
  description,
  isPartOf: { '@type': 'WebSite', name: BRAND, url: SITE_URL },
  inLanguage: 'en-IN'
});

// ---- the built-in pages (titles/descriptions mirror what the website already ships with) ----
const PAGES = [
  {
    path: '/',
    name: 'Home',
    meta_title: 'Neurocare Clinic | Dr Neeraj Kumar - Senior Consultant Neurologist in Vasant Kunj, New Delhi',
    meta_description:
      "Expert neurology care in Vasant Kunj, New Delhi by Dr Neeraj Kumar, Senior Consultant Neurologist. Migraine, epilepsy, stroke, Parkinson's disease, nerve disorders, back pain, memory problems and vertigo. Book your appointment today.",
    meta_keywords:
      "neurologist in Vasant Kunj, Dr Neeraj Kumar neurologist, neurologist in Delhi, migraine treatment Delhi, epilepsy treatment Delhi, stroke treatment, Parkinson's disease treatment, neurocare clinic",
    og_title: 'Neurocare Clinic | Dr Neeraj Kumar - Neurologist in Vasant Kunj, Delhi',
    schema: () => webPage('Neurocare Clinic | Dr Neeraj Kumar', '/', 'Neurology clinic in Vasant Kunj, New Delhi led by Dr Neeraj Kumar.'),
    priority: 1.0,
    changefreq: 'weekly'
  },
  {
    path: '/about',
    name: 'About Us',
    meta_title: `About Us | ${BRAND}`,
    meta_description:
      'Learn about Neurocare Clinic and Dr Neeraj Kumar, Senior Consultant Neurologist in Vasant Kunj, New Delhi — our mission, values and patient-first neurology care.',
    meta_keywords: 'about neurocare clinic, Dr Neeraj Kumar, senior consultant neurologist, neurology clinic Vasant Kunj',
    schema: () => webPage('About Neurocare Clinic', '/about', 'About Neurocare Clinic and Dr Neeraj Kumar.', 'AboutPage'),
    priority: 0.8,
    changefreq: 'monthly'
  },
  {
    path: '/doctors',
    name: 'Our Doctor',
    meta_title: `Our Doctor | ${BRAND}`,
    meta_description:
      'Meet Dr Neeraj Kumar, Senior Consultant Neurologist at Neurocare Clinic, Vasant Kunj, New Delhi — MBBS, MD (Medicine), DM (Neurology).',
    meta_keywords: 'Dr Neeraj Kumar, neurologist Vasant Kunj, DM neurology doctor Delhi, best neurologist south Delhi',
    schema: () => webPage('Our Doctor | Neurocare Clinic', '/doctors', 'Profile of Dr Neeraj Kumar, Senior Consultant Neurologist.'),
    priority: 0.8,
    changefreq: 'monthly'
  },
  {
    path: '/services',
    name: 'Services & Treatments',
    meta_title: `Neurology Treatments & Services | ${BRAND}`,
    meta_description:
      'Explore neurology treatments at Neurocare Clinic, Vasant Kunj, Delhi — epilepsy, headache and migraine, Parkinson’s disease, neuropathy, paralysis, vertigo, memory disorders and more.',
    meta_keywords: 'neurology treatment Delhi, epilepsy treatment, migraine treatment, Parkinson disease treatment, vertigo treatment, neuropathy treatment',
    schema: () => webPage('Neurology Treatments & Services', '/services', 'Neurology treatments offered at Neurocare Clinic.', 'CollectionPage'),
    priority: 0.9,
    changefreq: 'weekly'
  },
  {
    path: '/blog',
    name: 'Blog',
    meta_title: `Neurology Blog & Health Tips | ${BRAND}`,
    meta_description: 'Tips, news and insights on brain, nerve and spine health from Neurocare Clinic, Vasant Kunj, New Delhi.',
    meta_keywords: 'neurology blog, brain health tips, migraine tips, epilepsy awareness, stroke prevention, nerve health',
    og_type: 'website',
    schema: () => webPage('Neurocare Clinic Blog', '/blog', 'Brain, nerve and spine health articles.', 'CollectionPage'),
    priority: 0.7,
    changefreq: 'daily'
  },
  {
    path: '/offers',
    name: 'Offers & Discounts',
    meta_title: `Offers & Discounts | ${BRAND}`,
    meta_description: 'Current offers and discount coupons at Neurocare Clinic, Vasant Kunj, New Delhi.',
    meta_keywords: 'neurologist consultation offer, neurocare clinic discount, doctor consultation coupon Delhi',
    schema: () => webPage('Offers & Discounts', '/offers', 'Current offers at Neurocare Clinic.'),
    priority: 0.5,
    changefreq: 'weekly'
  },
  {
    path: '/reviews',
    name: 'Patient Reviews',
    meta_title: `Patient Reviews & Testimonials | ${BRAND}`,
    meta_description: 'Read what patients say about their experience with Dr Neeraj Kumar at Neurocare Clinic, Vasant Kunj, New Delhi.',
    meta_keywords: 'Dr Neeraj Kumar reviews, neurocare clinic reviews, neurologist reviews Vasant Kunj, patient testimonials',
    schema: () => webPage('Patient Reviews', '/reviews', 'Patient reviews of Dr Neeraj Kumar.'),
    priority: 0.7,
    changefreq: 'weekly'
  },
  {
    path: '/contact',
    name: 'Contact Us',
    meta_title: `Contact Us | ${BRAND}`,
    meta_description:
      'Contact Neurocare Clinic | Dr Neeraj Kumar, Senior Consultant Neurologist in Vasant Kunj, New Delhi. Call, WhatsApp or visit us to book your consultation.',
    meta_keywords: 'neurocare clinic contact, neurologist phone number Vasant Kunj, neurologist appointment Delhi, clinic address',
    schema: () => webPage('Contact Neurocare Clinic', '/contact', 'Contact details of Neurocare Clinic.', 'ContactPage'),
    priority: 0.8,
    changefreq: 'monthly'
  },
  {
    path: '/appointment',
    name: 'Book Appointment',
    meta_title: `Book Appointment | ${BRAND}`,
    meta_description:
      'Book your neurology appointment online with Dr Neeraj Kumar at Neurocare Clinic, Vasant Kunj, New Delhi. Choose your preferred time slot.',
    meta_keywords: 'book neurologist appointment, online appointment neurologist Delhi',
    robots_index: 0,
    robots_follow: 1,
    sitemap_include: 0,
    priority: 0.3,
    changefreq: 'monthly'
  },
  {
    path: '/login',
    name: 'Patient Login',
    meta_title: `Patient Login | ${BRAND}`,
    meta_description: 'Log in to your Neurocare Clinic patient account to manage appointments, prescriptions and family members.',
    robots_index: 0,
    robots_follow: 0,
    sitemap_include: 0,
    priority: 0.1,
    changefreq: 'yearly'
  },
  {
    path: '/profile',
    name: 'Patient Profile',
    meta_title: `My Profile | ${BRAND}`,
    meta_description: 'Your Neurocare Clinic patient profile — appointments, prescriptions, reports and family members.',
    robots_index: 0,
    robots_follow: 0,
    sitemap_include: 0,
    priority: 0.1,
    changefreq: 'yearly'
  },
  {
    path: '/terms',
    name: 'Terms & Conditions',
    meta_title: `Terms & Conditions | ${BRAND}`,
    meta_description: 'Terms and conditions for using the Neurocare Clinic website and booking appointments with Dr Neeraj Kumar.',
    robots_index: 0,
    robots_follow: 1,
    sitemap_include: 0,
    priority: 0.2,
    changefreq: 'yearly'
  },
  {
    path: '/privacy-policy',
    name: 'Privacy Policy',
    meta_title: `Privacy Policy | ${BRAND}`,
    meta_description: 'How Neurocare Clinic collects, uses and protects your personal and medical information.',
    robots_index: 0,
    robots_follow: 1,
    sitemap_include: 0,
    priority: 0.2,
    changefreq: 'yearly'
  }
];

const toRow = (p) => {
  const description = p.meta_description;
  const title = p.meta_title;
  return {
    path: p.path,
    name: p.name,
    is_system: 1,
    meta_title: title,
    meta_description: description,
    meta_keywords: p.meta_keywords || null,
    canonical_url: abs(p.path),
    robots_index: p.robots_index === 0 ? 0 : 1,
    robots_follow: p.robots_follow === 0 ? 0 : 1,
    og_title: p.og_title || title,
    og_description: description,
    og_image: null, // set a real share image from Admin > Page SEO. Website falls back to /logo.png
    og_type: p.og_type || 'website',
    twitter_card: 'summary_large_image',
    twitter_title: p.og_title || title,
    twitter_description: description,
    twitter_image: null,
    schema_json: p.schema ? JSON.stringify(p.schema()) : null,
    sitemap_include: p.sitemap_include === 0 ? 0 : 1,
    sitemap_changefreq: p.changefreq || 'monthly',
    sitemap_priority: p.priority ?? 0.5
  };
};

(async () => {
  try {
    await ensureTables(pool);
    console.log(`🌱 Seeding page SEO (site: ${SITE_URL}${FORCE ? ', FORCE overwrite' : ''})`);

    let inserted = 0;
    let updated = 0;
    let skipped = 0;

    for (const page of PAGES) {
      const row = toRow(page);
      const keys = Object.keys(row);
      const [existing] = await pool.query('SELECT id FROM page_seo WHERE path = ?', [row.path]);

      if (!existing.length) {
        await pool.query(`INSERT INTO page_seo (${keys.join(', ')}) VALUES (${keys.map(() => '?').join(', ')})`, keys.map((k) => row[k]));
        inserted++;
      } else if (FORCE) {
        await pool.query(`UPDATE page_seo SET ${keys.map((k) => `${k} = ?`).join(', ')} WHERE id = ?`, [...keys.map((k) => row[k]), existing[0].id]);
        updated++;
      } else {
        skipped++;
      }
    }

    console.log(`✅ Page SEO ready — inserted: ${inserted}, overwritten: ${updated}, kept (already exists): ${skipped}`);
  } catch (e) {
    console.error('❌ SEO seed failed:', e.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
})();
