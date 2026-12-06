import { Faq } from '@/components/Faq';
import { Hero } from '@/components/Hero';
import { JsonLd } from '@/components/JsonLd';
import { Plans } from '@/components/Plans';
import { FeatureRows, FinalCta, HowItWorks, MoreFeatures, Streams, SubjectStrip } from '@/components/Sections';
import { FAQ, PLANS, SITE } from '@/lib/site';

export default function HomePage() {
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'Organization', name: SITE.name, url: SITE.url, logo: `${SITE.url}/brand/app-icon.png`, email: SITE.supportEmail },
          { '@type': 'WebSite', name: SITE.name, url: SITE.url, inLanguage: 'en-LK' },
          {
            '@type': 'SoftwareApplication', name: SITE.name, applicationCategory: 'EducationalApplication', operatingSystem: 'Android',
            description: SITE.description,
            offers: PLANS.map((p) => ({ '@type': 'Offer', name: p.name, price: p.priceLkr, priceCurrency: 'LKR', url: `${SITE.url}/join?plan=${p.id}` })),
          },
          { '@type': 'FAQPage', mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
        ],
      }} />
      <Hero />
      <SubjectStrip />
      <FeatureRows />
      <Streams />
      <MoreFeatures />
      <HowItWorks />
      <Plans />
      <Faq />
      <FinalCta />
    </>
  );
}
