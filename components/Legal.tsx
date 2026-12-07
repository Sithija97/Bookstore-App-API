import type { ReactNode } from 'react';

/** Shared layout for the privacy and terms pages: readable line length, clear headings, a contents list. */
export function LegalPage({ title, updated, intro, sections }: {
  title: string;
  updated: string;
  intro: ReactNode;
  sections: { id: string; title: string; body: ReactNode }[];
}) {
  return (
    <article className="container-page max-w-3xl py-16 lg:py-20">
      <p className="text-sm font-medium text-gray-11">Last updated {updated}</p>
      <h1 className="mt-2 text-4xl font-bold sm:text-5xl">{title}</h1>
      <div className="mt-6 space-y-4 text-lg leading-relaxed text-gray-11">{intro}</div>

      <nav aria-label="On this page" className="mt-10 rounded-xl border border-gray-6 bg-gray-2 p-5">
        <p className="text-sm font-semibold uppercase tracking-wider text-gray-11">On this page</p>
        <ol className="mt-3 grid gap-x-6 gap-y-1.5 text-[15px] sm:grid-cols-2">
          {sections.map((s, i) => (
            <li key={s.id}><a href={`#${s.id}`} className="text-accent-11 hover:underline">{i + 1}. {s.title}</a></li>
          ))}
        </ol>
      </nav>

      {sections.map((s, i) => (
        <section key={s.id} id={s.id} className="mt-12 scroll-mt-24" aria-labelledby={`${s.id}-h`}>
          <h2 id={`${s.id}-h`} className="text-2xl font-bold">{i + 1}. {s.title}</h2>
          <div className="mt-4 space-y-4 text-[16px] leading-relaxed text-gray-12">{s.body}</div>
        </section>
      ))}
    </article>
  );
}

export function List({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-2 pl-6 marker:text-gray-8">{children}</ul>;
}
