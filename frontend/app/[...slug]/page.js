import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getDynamicPage } from '@/lib/api';
import { metadataFromSeo, customSchemas } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema, SITE_URL } from '@/lib/schema';

// Pages created in Admin > Dynamic Pages. Built-in routes (/about, /blog ...) always win over
// this catch-all, and the admin cannot create a page on a reserved URL.
export const revalidate = 60;
export const dynamicParams = true;

const toPath = (slugParts) => (slugParts || []).map((s) => decodeURIComponent(s)).join('/');

// Bots probe things like /wp-login.php or /x.map — don't spend an API call on them.
const looksLikeFile = (path) => /\.[a-z0-9]{2,5}$/i.test(path);

async function loadPage(params) {
  const path = toPath(params.slug);
  if (!path || looksLikeFile(path)) return null;
  const res = await getDynamicPage(path);
  return res?.page || null;
}

export async function generateMetadata({ params }) {
  const page = await loadPage(params);
  if (!page) return { title: 'Page Not Found', robots: { index: false, follow: false } };

  return metadataFromSeo(
    { ...page, og_image: page.og_image || page.featured_image },
    { title: page.title, description: page.excerpt || undefined },
    `/${page.slug}`
  );
}

export default async function DynamicPage({ params }) {
  const page = await loadPage(params);
  if (!page) notFound();

  const path = `/${page.slug}`;
  const crumbs = [{ name: 'Home', path: '/' }, { name: page.title, path }];
  const custom = customSchemas(page);

  // Admin-provided JSON-LD wins. Otherwise a sensible WebPage schema is generated.
  const schemas = custom.length
    ? custom
    : [
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: page.meta_title || page.title,
          description: page.meta_description || page.excerpt || undefined,
          url: page.canonical_url || `${SITE_URL}${path}`,
          datePublished: page.published_at || undefined,
          dateModified: page.updated_at || undefined,
          inLanguage: 'en-IN',
          isPartOf: { '@type': 'WebSite', name: 'Neurocare Clinic', url: SITE_URL }
        }
      ];

  return (
    <>
      {schemas.map((s, i) => <JsonLd key={i} data={s} />)}
      <JsonLd data={breadcrumbSchema(crumbs)} />

      {page.show_hero ? (
        <section className="bg-brand-50 py-12">
          <div className="container-x">
            <p className="text-slate-500 text-sm mb-2">
              <Link href="/" className="hover:text-brand-700">Home</Link> <span className="mx-1">/</span> {page.title}
            </p>
            <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900">{page.title}</h1>
            {page.excerpt && <p className="text-slate-600 mt-3 max-w-3xl">{page.excerpt}</p>}
          </div>
        </section>
      ) : null}

      <section className="container-x py-12">
        <article className="max-w-4xl mx-auto">
          {!page.show_hero && <h1 className="sr-only">{page.title}</h1>}
          {page.featured_image && (
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden mb-8 shadow-card">
              <Image src={page.featured_image} alt={page.title} fill className="object-cover" priority />
            </div>
          )}
          <div className="cms-content" dangerouslySetInnerHTML={{ __html: page.content || '' }} />
        </article>
      </section>
    </>
  );
}
