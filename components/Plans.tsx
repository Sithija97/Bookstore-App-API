import { Check, Clock, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { formatLkr, PLANS } from '@/lib/site';

export function Plans() {
  return (
    <section id="plans" className="bg-gray-2 py-16 lg:py-24" aria-labelledby="plans-h">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="plans-h" className="text-3xl font-bold sm:text-[42px] sm:leading-[1.1]">Choose your plan.</h2>
          <p className="mt-4 text-lg text-gray-11">Start free. Upgrade when you want more. Cancel by simply not renewing.</p>
        </div>
        <div className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
          {PLANS.map((p) => (
            <article key={p.id} className={`relative flex flex-col rounded-2xl border bg-surface p-7 ${p.popular ? 'border-accent-9 bg-gradient-to-b from-accent-3 via-surface to-surface shadow-xl shadow-accent-9/10 ring-2 ring-accent-9' : 'border-gray-6'}`}>
              {p.popular ? <span className="absolute -top-3 left-7 rounded-full bg-accent-9 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">Most popular</span> : null}
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className="mt-1 text-[15px] text-gray-11">{p.blurb}</p>
              <div className="mt-6">
                {p.listPriceLkr && p.listPriceLkr > p.priceLkr ? (
                  <p className="mb-1 flex items-center gap-2">
                    <span className="text-lg text-gray-9 line-through decoration-2"><span className="sr-only">Regular price </span>{formatLkr(p.listPriceLkr)}</span>
                    <span className="rounded-full bg-green-3 px-2.5 py-0.5 text-xs font-bold text-green-11">Save {formatLkr(p.listPriceLkr - p.priceLkr)}</span>
                  </p>
                ) : null}
                <p className="flex items-baseline gap-1.5">
                  <span className="sr-only">{p.listPriceLkr ? 'Launch price ' : 'Price '}</span>
                  <span className="font-heading text-[44px] font-bold leading-none tracking-tight">{formatLkr(p.priceLkr)}</span>
                  {p.priceLkr > 0 ? <span className="text-[15px] text-gray-11">/ month</span> : null}
                </p>
                {p.offerNote ? <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-accent-3 px-3 py-1 text-[13px] font-semibold text-accent-11"><Sparkles size={14} aria-hidden />{p.offerNote}</p> : null}
              </div>
              <ul className="mt-6 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f.text} className="flex gap-3 text-[15px]">
                    {f.soon ? <Clock size={18} className="mt-0.5 shrink-0 text-amber-9" aria-hidden /> : <Check size={18} className="mt-0.5 shrink-0 text-green-9" aria-hidden />}
                    <span className={f.soon ? 'text-gray-11' : ''}>
                      {f.text}{f.soon ? <span className="ml-2 rounded-full bg-amber-3 px-2 py-0.5 text-[11px] font-semibold text-amber-11">Soon</span> : null}
                    </span>
                  </li>
                ))}
              </ul>
              <Link href={`/join?plan=${p.id}`} className={`mt-8 ${p.popular ? 'btn-solid' : 'btn-outline'}`}>
                {p.priceLkr === 0 ? 'Start free' : `Choose ${p.name}`}
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-gray-11">Prices in Sri Lankan rupees. Pay by bank transfer and send the receipt on WhatsApp. Card payments are coming soon.</p>
      </div>
    </section>
  );
}
