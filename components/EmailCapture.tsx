import { ArrowRight } from 'lucide-react';

/** Netflix-style "email first" start. A plain GET form, so it works before any JavaScript loads. */
export function EmailCapture({ id, dark = false, plan }: { id: string; dark?: boolean; plan?: string }) {
  return (
    <form action="/join" method="get" className="w-full max-w-xl">
      <label htmlFor={id} className={`mb-2 block text-[15px] font-medium ${dark ? 'text-slate-200' : 'text-gray-11'}`}>
        Ready to join? Enter the Google email you’ll use in the app.
      </label>
      {plan ? <input type="hidden" name="plan" value={plan} /> : null}
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id={id} name="email" type="email" required autoComplete="email" inputMode="email"
          placeholder="you@gmail.com"
          className={`field rounded-full px-5 sm:flex-1 ${dark ? 'border-white/20 bg-white/10 text-white placeholder:text-slate-400 focus:bg-white/15' : ''}`}
        />
        <button type="submit" className="btn-solid h-12 shrink-0 px-7">
          Get started <ArrowRight size={18} />
        </button>
      </div>
    </form>
  );
}
