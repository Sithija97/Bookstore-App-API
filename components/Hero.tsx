import { Check } from 'lucide-react';
import { EmailCapture } from './EmailCapture';
import { HomeScreen, SubjectScreen } from './phone/Screens';

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="absolute -right-40 -top-40 hidden h-[640px] w-[640px] rounded-full bg-accent-3 lg:block" />
      <div className="container-page relative grid items-center gap-12 pb-16 pt-14 lg:grid-cols-[1.05fr_1fr] lg:pb-24 lg:pt-20">
        <div>
          <span className="eyebrow">Now enrolling · A/L students</span>
          <h1 className="mt-5 text-[40px] font-bold leading-[1.05] sm:text-6xl">
            Every A/L paper.<br />One calm app.
          </h1>
          <p className="mt-5 max-w-lg text-lg text-gray-11">
            Past papers, model papers, marking schemes and notes from your own tutors, organised by subject and year, and ready to open without internet.
          </p>
          <div className="mt-8"><EmailCapture id="hero-email" /></div>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-gray-11">
            {['No ads', 'Nothing billed to your phone', 'Free plan available'].map((t) => (
              <li key={t} className="flex items-center gap-1.5"><Check size={16} className="text-green-9" />{t}</li>
            ))}
          </ul>
        </div>
        <div className="relative flex justify-center lg:justify-end" aria-label="AuraLab app screens">
          <div className="flex items-start gap-4 lg:gap-6">
            <div className="hidden sm:block lg:hidden xl:block"><div className="mt-14"><SubjectScreen scale={0.72} /></div></div>
            <HomeScreen scale={0.82} />
          </div>
        </div>
      </div>
    </section>
  );
}
