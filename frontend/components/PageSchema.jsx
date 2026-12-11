import JsonLd from '@/components/JsonLd';
import { getPageSeo } from '@/lib/api';
import { customSchemas } from '@/lib/seo';

// Renders the JSON-LD the admin saved for a built-in page (Admin > Page SEO > Schema).
// Same URL as generateMetadata() uses, so Next's fetch cache dedupes it to one API call.
export default async function PageSchema({ path }) {
  const res = await getPageSeo(path);
  return customSchemas(res?.seo).map((data, i) => <JsonLd key={i} data={data} />);
}
