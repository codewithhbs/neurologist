import { getPageMetadata } from '@/lib/seo';

// profile/page.js is a client component and cannot export metadata, so it lives here.
export async function generateMetadata() {
  return getPageMetadata('/profile', {
    title: 'My Profile',
    description: 'Your Neurocare Clinic patient profile.',
    robots: { index: false, follow: false }
  });
}

export default function ProfileLayout({ children }) {
  return children;
}
