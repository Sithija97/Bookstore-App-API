import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Privacy policy', alternates: { canonical: '/privacy' } };

// TODO: replace with your real text. The app's brand.ts links to both pages, and the Play Store needs a privacy policy.
export default function Page() {
  return (
    <div className="container-page max-w-3xl py-16">
      <h1 className="text-4xl font-bold">Privacy policy</h1>
      <p className="mt-4 text-gray-11">This page is a placeholder. Add your Privacy policy here before launch.</p>
    </div>
  );
}
