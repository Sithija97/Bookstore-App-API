import { ChevronDown } from 'lucide-react';
import { FAQ } from '@/lib/site';

/** Native <details>, so it works with no JavaScript and is read by search engines. */
export function Faq() {
  return (
    <section id="faq" className="bg-surface py-16 lg:py-24" aria-labelledby="faq-h">
      <div className="container-page max-w-3xl">
        <h2 id="faq-h" className="text-center text-3xl font-bold sm:text-[42px] sm:leading-[1.1]">Questions, answered.</h2>
        <div className="mt-10 divide-y divide-gray-5 rounded-xl border border-gray-6">
          {FAQ.map((f) => (
            <details key={f.q} className="group px-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}<ChevronDown className="shrink-0 text-gray-9 transition group-open:rotate-180" size={20} />
              </summary>
              <p className="pb-5 text-[16px] leading-relaxed text-gray-11">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
