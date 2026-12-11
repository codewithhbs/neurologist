// Turns an SEO row from the admin panel (page_seo / dynamic_pages) into a Next.js `metadata` object.
// Anything the admin leaves blank falls back to the hard-coded defaults passed by each page,
// so a missing/failed API call never breaks a page's <head>.
import { getPageSeo } from '@/lib/api';
import { SITE_URL } from '@/lib/schema';

const SITE_NAME = 'Neurocare Clinic';
const DEFAULT_OG_IMAGE = `${SITE_URL}/logo.png`;

const absUrl = (path) => (path === '/' ? SITE_URL : `${SITE_URL}${path}`);

const isOn = (v, fallback = true) => (v === undefined || v === null ? fallback : v === true || v === 1 || v === '1');

export function metadataFromSeo(seo, fallback = {}, path = '/') {
  const s = seo || {};

  // plain-string title (fallback may be { absolute } on the home page)
  const fallbackTitle = typeof fallback.title === 'string' ? fallback.title : fallback.title?.absolute;
  const title = s.meta_title || fallbackTitle;
  const description = s.meta_description || fallback.description;
  const canonical = s.canonical_url || absUrl(path);
  const index = isOn(s.robots_index, fallback.robots?.index ?? true);
  const follow = isOn(s.robots_follow, fallback.robots?.follow ?? true);

  const ogImage = s.og_image || DEFAULT_OG_IMAGE;
  const twImage = s.twitter_image || s.og_image || DEFAULT_OG_IMAGE;
  const ogTitle = s.og_title || title;
  const ogDescription = s.og_description || description;

  const keywords = s.meta_keywords
    ? s.meta_keywords.split(',').map((k) => k.trim()).filter(Boolean)
    : undefined;

  const metadata = {
    // Admin-entered titles are used exactly as typed (no "| Neurocare Clinic" appended).
    // Hard-coded fallbacks keep the layout's title template.
    title: s.meta_title ? { absolute: s.meta_title } : fallback.title,
    description,
    keywords,
    alternates: { canonical },
    robots: {
      index,
      follow,
      googleBot: { index, follow, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 }
    },
    openGraph: {
      type: s.og_type || 'website',
      siteName: SITE_NAME,
      locale: 'en_IN',
      url: canonical,
      title: ogTitle,
      description: ogDescription,
      images: [{ url: ogImage }]
    },
    twitter: {
      card: s.twitter_card || 'summary_large_image',
      title: s.twitter_title || ogTitle,
      description: s.twitter_description || ogDescription,
      images: [twImage]
    }
  };

  return metadata;
}

/** Use inside a page's generateMetadata(): `return getPageMetadata('/about', { title, description })` */
export async function getPageMetadata(path, fallback = {}) {
  const res = await getPageSeo(path);
  return metadataFromSeo(res?.seo, fallback, path);
}

/** Custom JSON-LD saved in the admin (object or array) -> array of schema objects. */
export function customSchemas(seo) {
  const raw = seo?.schema_json;
  if (!raw) return [];
  const list = Array.isArray(raw) ? raw : [raw];
  return list.filter((x) => x && typeof x === 'object');
}
