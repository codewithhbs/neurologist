import { getDoctors, getServices, getBlogs, getAllPageSeo, getDynamicPages } from '@/lib/api';
import { SITE_URL } from '@/lib/schema';

// Fallback used only if the SEO API is unreachable.
const DEFAULT_STATIC = ['', '/about', '/doctors', '/services', '/blog', '/offers', '/reviews', '/contact'];

const on = (v) => v === true || v === 1 || v === '1';

export default async function sitemap() {
  const [doctorsRes, servicesRes, blogsRes, seoRes, pagesRes] = await Promise.all([
    getDoctors(),
    getServices(),
    getBlogs(1, 200),
    getAllPageSeo(),
    getDynamicPages()
  ]);

  // Built-in pages: driven by Admin > Page SEO (include in sitemap / noindex / priority / frequency)
  const seoRows = seoRes?.pages || [];
  const staticRoutes = seoRows.length
    ? seoRows
        .filter((r) => on(r.sitemap_include) && on(r.robots_index))
        .map((r) => ({
          url: r.canonical_url || (r.path === '/' ? SITE_URL : `${SITE_URL}${r.path}`),
          lastModified: r.updated_at ? new Date(r.updated_at) : new Date(),
          changeFrequency: r.sitemap_changefreq || 'monthly',
          priority: Number(r.sitemap_priority ?? 0.5)
        }))
    : DEFAULT_STATIC.map((path) => ({
        url: `${SITE_URL}${path}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: path === '' ? 1 : 0.8
      }));

  // Admin-created pages (published only, respecting each page's own sitemap + noindex flags)
  const dynamicRoutes = (pagesRes?.pages || [])
    .filter((p) => on(p.sitemap_include) && on(p.robots_index))
    .map((p) => ({
      url: `${SITE_URL}/${p.slug}`,
      lastModified: p.updated_at ? new Date(p.updated_at) : new Date(),
      changeFrequency: p.sitemap_changefreq || 'monthly',
      priority: Number(p.sitemap_priority ?? 0.5)
    }));

  const doctorRoutes = (doctorsRes?.doctors || []).map((d) => ({
    url: `${SITE_URL}/doctors/${d.slug}`,
    lastModified: d.updated_at ? new Date(d.updated_at) : new Date(),
    changeFrequency: 'monthly',
    priority: 0.7
  }));

  const serviceRoutes = (servicesRes?.services || []).map((s) => ({
    url: `${SITE_URL}/services/${s.slug}`,
    lastModified: s.updated_at ? new Date(s.updated_at) : new Date(),
    changeFrequency: 'monthly',
    priority: 0.9
  }));

  const blogRoutes = (blogsRes?.blogs || []).map((b) => ({
    url: `${SITE_URL}/blog/${b.slug}`,
    lastModified: b.published_at ? new Date(b.published_at) : new Date(),
    changeFrequency: 'monthly',
    priority: 0.6
  }));

  return [...staticRoutes, ...dynamicRoutes, ...doctorRoutes, ...serviceRoutes, ...blogRoutes];
}
