import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Terms of use', alternates: { canonical: '/terms' } };

// TODO: replace with your real text. The app's brand.ts links to both pages, and the Play Store needs a privacy policy.
export default function Page() {
  return (
    <div className="container-page max-w-3xl py-16">
      <h1 className="text-4xl font-bold">Terms of use</h1>
      <p className="mt-4 text-gray-11">This page is a placeholder. Add your Terms of use here before launch.</p>
    </div>
  );
}
