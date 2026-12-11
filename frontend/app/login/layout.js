import { getPageMetadata } from '@/lib/seo';

// login/page.js is a client component and cannot export metadata, so it lives here.
export async function generateMetadata() {
  return getPageMetadata('/login', {
    title: 'Patient Login',
    description: 'Log in to your Neurocare Clinic patient account.',
    robots: { index: false, follow: false }
  });
}

export default function LoginLayout({ children }) {
  return children;
}
