'use client';

import { ArrowLeft, ArrowRight, Check, Clock, Copy, CreditCard, Loader2, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { registrationSchema } from '@/lib/registration';
import { examYears, formatLkr, PLANS, SITE, STREAMS, whatsappLink, type PlanId } from '@/lib/site';

type Form = { name: string; email: string; whatsapp: string; alYear: string; stream: string; phone: 'android' | 'iphone'; website: string };
const STEPS = ['Your details', 'Choose a plan', 'Pay and confirm'];

export function JoinFlow({ initialEmail, initialPlan }: { initialEmail: string; initialPlan: string }) {
  const years = useMemo(() => examYears(), []);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Form>({ name: '', email: initialEmail, whatsapp: '', alYear: String(years[0]), stream: '', phone: 'android', website: '' });
  const [plan, setPlan] = useState<PlanId>(PLANS.find((p) => p.id === initialPlan)?.id ?? 'standard');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ref, setRef] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [serverError, setServerError] = useState('');

  const chosen = PLANS.find((p) => p.id === plan)!;
  const stream = STREAMS.find((s) => s.id === form.stream);
  const clear = (k: string) => setErrors((er) => { const { [k]: _drop, ...rest } = er; return rest; });
  const set = (k: keyof Form) => (e: { target: { value: string } }) => { clear(k); setForm((f) => ({ ...f, [k]: e.target.value })); };

  function validateDetails() {
    const r = registrationSchema.omit({ plan: true }).safeParse(form);
    const next: Record<string, string> = {};
    if (!r.success) for (const [k, v] of Object.entries(r.error.flatten().fieldErrors)) next[k] = (v as string[])[0];
    if (!form.stream) next.stream = 'Choose your stream';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function register() {
    setBusy(true);
    setServerError('');
    try {
      const res = await fetch('/api/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...form, plan }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? 'Something went wrong');
      setRef(json.ref);
    } catch (e) {
      setServerError((e as Error).message || 'Something went wrong. Check your connection and try again.');
    } finally {
      setBusy(false);
    }
  }

  async function next() {
    if (step === 0 && !validateDetails()) return;
    const to = step + 1;
    setStep(to);
    if (to === 2) await register();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const message = ref
    ? [
        'Hi AuraLab, I’d like to join.',
        `Ref: ${ref}`,
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `A/L year: ${form.alYear}`,
        `Stream: ${stream?.name ?? form.stream}`,
        `Plan: ${chosen.name} (${formatLkr(chosen.priceLkr)}/month)`,
        'My payment receipt is attached.',
      ].join('\n')
    : '';

  return (
    <div className="bg-gray-2 py-10 sm:py-16">
      <div className="container-page max-w-2xl">
        <h1 className="text-center text-3xl font-bold sm:text-4xl">Join AuraLab</h1>
        <ol className="mx-auto mt-8 flex max-w-md items-center justify-between" aria-label="Progress">
          {STEPS.map((s, i) => (
            <li key={s} className="flex flex-1 items-center last:flex-none" aria-current={i === step ? 'step' : undefined}>
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${i < step ? 'bg-accent-9 text-white' : i === step ? 'bg-accent-9 text-white ring-4 ring-accent-5' : 'bg-gray-4 text-gray-11'}`}>
                {i < step ? <Check size={16} /> : i + 1}
              </span>
              <span className="sr-only">{s}</span>
              {i < STEPS.length - 1 ? <span className={`mx-2 h-0.5 flex-1 ${i < step ? 'bg-accent-9' : 'bg-gray-5'}`} /> : null}
            </li>
          ))}
        </ol>
        <p className="mt-3 text-center text-[15px] font-semibold text-gray-11">{STEPS[step]}</p>

        <div className="mt-6 rounded-2xl border border-gray-6 bg-surface p-6 sm:p-8">
          {step === 0 && (
            <div className="space-y-5">
              <Field label="Full name" error={errors.name}><input className="field" autoComplete="name" value={form.name} onChange={set('name')} /></Field>
              <Field label="Google email" hint="Use the Google account you’ll sign in with on your phone. Your plan is linked to it." error={errors.email}>
                <input className="field" type="email" autoComplete="email" inputMode="email" value={form.email} onChange={set('email')} placeholder="you@gmail.com" />
              </Field>
              <Field label="WhatsApp number" hint="We’ll confirm your payment here." error={errors.whatsapp}>
                <input className="field" type="tel" autoComplete="tel" inputMode="tel" value={form.whatsapp} onChange={set('whatsapp')} placeholder="077 123 4567" />
              </Field>
              <Field label="A/L exam year" error={errors.alYear}>
                <select className="field" value={form.alYear} onChange={set('alYear')}>{years.map((y) => <option key={y}>{y}</option>)}</select>
              </Field>
              <fieldset>
                <legend className="mb-2 text-[15px] font-semibold">Your stream</legend>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {STREAMS.map((s) => (
                    <label key={s.id} className={`flex cursor-pointer flex-col rounded-lg border p-3.5 transition ${form.stream === s.id ? 'border-accent-9 bg-accent-3' : 'border-gray-6 hover:bg-gray-2'}`}>
                      <input type="radio" name="stream" className="sr-only" checked={form.stream === s.id} onChange={() => { clear('stream'); setForm((f) => ({ ...f, stream: s.id })); }} />
                      <span className="flex items-center justify-between gap-2 font-semibold">{s.name}{!s.live ? <span className="rounded-full bg-gray-3 px-2 py-0.5 text-[11px] font-semibold text-gray-11">Waitlist</span> : null}</span>
                      <span className="mt-0.5 text-[13px] text-gray-11">{s.subjects}</span>
                    </label>
                  ))}
                </div>
                {errors.stream ? <p role="alert" className="mt-2 text-sm text-red-9">{errors.stream}</p> : null}
                {stream && !stream.live ? <p className="mt-2 rounded-lg bg-amber-3 px-3 py-2 text-sm text-amber-11">These subjects aren’t in the app yet. You’ll join the waitlist and we’ll tell you when they open.</p> : null}
              </fieldset>
              <fieldset>
                <legend className="mb-2 text-[15px] font-semibold">Your phone</legend>
                <div className="flex gap-2.5">
                  {(['android', 'iphone'] as const).map((p) => (
                    <label key={p} className={`flex flex-1 cursor-pointer items-center justify-center rounded-full border py-3 text-[15px] font-semibold ${form.phone === p ? 'border-accent-9 bg-accent-3 text-accent-11' : 'border-gray-6'}`}>
                      <input type="radio" name="phone" className="sr-only" checked={form.phone === p} onChange={() => setForm((f) => ({ ...f, phone: p }))} />
                      {p === 'android' ? 'Android' : 'iPhone (coming soon)'}
                    </label>
                  ))}
                </div>
              </fieldset>
              <input tabIndex={-1} autoComplete="off" aria-hidden className="hidden" value={form.website} onChange={set('website')} name="website" />
            </div>
          )}

          {step === 1 && (
            <div className="space-y-3">
              {PLANS.map((p) => (
                <label key={p.id} className={`relative flex cursor-pointer gap-4 rounded-xl border p-5 transition ${plan === p.id ? 'border-accent-9 bg-accent-3' : 'border-gray-6 hover:bg-gray-2'}`}>
                  <input type="radio" name="plan" className="sr-only" checked={plan === p.id} onChange={() => setPlan(p.id)} />
                  <span className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${plan === p.id ? 'border-accent-9 bg-accent-9 text-white' : 'border-gray-7'}`}>{plan === p.id ? <Check size={12} strokeWidth={3} /> : null}</span>
                  <span className="flex-1">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="text-lg font-bold">{p.name}{p.popular ? <span className="ml-2 rounded-full bg-accent-9 px-2 py-0.5 text-[11px] font-bold uppercase text-white">Popular</span> : null}</span>
                      <span className="font-heading text-lg font-bold">{p.listPriceLkr ? <span className="mr-2 text-sm font-normal text-gray-9 line-through"><span className="sr-only">Regular price </span>{formatLkr(p.listPriceLkr)}</span> : null}{formatLkr(p.priceLkr)}{p.priceLkr > 0 ? <span className="text-sm font-normal text-gray-11"> /mo</span> : null}</span>
                    </span>
                    <span className="mt-1 block text-[14px] text-gray-11">{p.blurb}</span>
                    <span className="mt-3 block space-y-1.5">
                      {p.features.filter((f) => !f.soon).slice(0, 4).map((f) => (
                        <span key={f.text} className="flex gap-2 text-[14px]"><Check size={16} className="mt-0.5 shrink-0 text-green-9" />{f.text}</span>
                      ))}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          )}

          {step === 2 && (
            <div>
              {busy && !ref ? <p className="flex items-center justify-center gap-2 py-10 text-gray-11"><Loader2 className="animate-spin" size={20} />Saving your details…</p> : null}
              {serverError ? (
                <div role="alert" className="rounded-lg bg-red-3 p-4 text-red-11">
                  <p>{serverError}</p>
                  <button onClick={register} className="btn-solid mt-3 h-10 bg-red-9 px-5 hover:bg-red-10">Try again</button>
                </div>
              ) : null}
              {ref && chosen.priceLkr === 0 ? (
                <div className="text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-3 text-green-11"><Check size={28} /></span>
                  <h2 className="mt-4 text-2xl font-bold">You’re in!</h2>
                  <p className="mt-2 text-gray-11">Your Free plan is ready. Install the app and sign in with <strong className="text-gray-12">{form.email}</strong>.</p>
                  <p className="mt-4 text-sm text-gray-11">Your reference: <strong className="text-gray-12">{ref}</strong></p>
                  <AppLink />
                </div>
              ) : null}
              {ref && chosen.priceLkr > 0 ? (
                <div className="space-y-6">
                  <div className="rounded-xl bg-accent-3 p-5">
                    <p className="text-sm font-medium text-accent-11">{chosen.name} plan · 1 month</p>
                    <p className="font-heading text-3xl font-bold text-accent-12">{formatLkr(chosen.priceLkr)}</p>
                    <p className="mt-2 text-sm text-accent-11">Reference <strong className="font-bold">{ref}</strong>. Write it in the transfer remarks.</p>
                  </div>
                  <section aria-labelledby="bank-h">
                    <h2 id="bank-h" className="mb-2 text-[15px] font-semibold">1. Transfer to this account</h2>
                    <dl className="divide-y divide-gray-5 rounded-lg border border-gray-6 text-[15px]">
                      {[['Bank', SITE.bank.bank], ['Branch', SITE.bank.branch], ['Account name', SITE.bank.accountName], ['Account number', SITE.bank.accountNumber]].map(([k, v]) => (
                        <div key={k} className="flex items-center justify-between gap-3 px-4 py-3">
                          <dt className="text-gray-11">{k}</dt>
                          <dd className="flex items-center gap-2 font-semibold">{v}<CopyButton text={v} /></dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                  <section aria-labelledby="wa-h">
                    <h2 id="wa-h" className="mb-2 text-[15px] font-semibold">2. Send your receipt on WhatsApp</h2>
                    <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn h-14 w-full bg-[#15803d] text-base text-white hover:bg-[#166534]">
                      <MessageCircle size={20} /> Send receipt on WhatsApp
                    </a>
                    <p className="mt-2 text-sm text-gray-11">WhatsApp opens with your details filled in. Attach a photo or screenshot of your receipt and send. {SITE.activationNote}</p>
                  </section>
                  <button disabled className="btn-outline w-full justify-between" aria-disabled>
                    <span className="flex items-center gap-2"><CreditCard size={18} />Pay online with card</span>
                    <span className="flex items-center gap-1 rounded-full bg-amber-3 px-2.5 py-0.5 text-xs font-semibold text-amber-11"><Clock size={12} />Coming soon</span>
                  </button>
                  <div className="rounded-lg border border-gray-6 p-4 text-sm text-gray-11">
                    <p className="font-semibold text-gray-12">Then, in the app</p>
                    <p className="mt-1">Install AuraLab and sign in with <strong className="text-gray-12">{form.email}</strong>. Until we confirm your payment you can use the Free plan.</p>
                    <AppLink />
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between">
          {step > 0 && step < 2 ? <button onClick={() => setStep(step - 1)} className="btn-outline h-11"><ArrowLeft size={18} />Back</button> : <span />}
          {step < 2 ? <button onClick={next} className="btn-solid">{step === 1 ? (chosen.priceLkr === 0 ? 'Finish' : 'Continue to payment') : 'Continue'}<ArrowRight size={18} /></button> : <Link href="/" className="text-[15px] font-medium text-accent-11 hover:underline">Back to home</Link>}
        </div>
      </div>
    </div>
  );
}

function AppLink() {
  return SITE.playStoreUrl ? (
    <a href={SITE.playStoreUrl} className="btn-solid mt-4">Get it on Google Play</a>
  ) : (
    <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-gray-3 px-3 py-1.5 text-sm font-medium text-gray-11"><Clock size={14} />Play Store link coming soon. We’ll message you on WhatsApp.</p>
  );
}

function Field({ label, hint, error, children }: { label: string; hint?: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[15px] font-semibold">{label}</span>
      {children}
      {hint && !error ? <span className="mt-1.5 block text-[13px] text-gray-11">{hint}</span> : null}
      {error ? <span role="alert" className="mt-1.5 block text-[13px] text-red-9">{error}</span> : null}
    </label>
  );
}

function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" aria-label={`Copy ${text}`} onClick={async () => { try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1500); } catch { /* clipboard blocked */ } }} className="rounded-md p-1.5 text-gray-9 hover:bg-gray-3 hover:text-gray-12">
      {done ? <Check size={16} className="text-green-9" /> : <Copy size={16} />}
    </button>
  );
}
