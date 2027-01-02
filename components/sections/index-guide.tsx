import { getTranslations } from 'next-intl/server';

/**
 * Supporting copy for the four index routes (products, projects, blog,
 * contact).
 *
 * Each of those pages rendered a heading, one sentence and a grid of links —
 * 172-202 words in every locale, which is below the point where a page reads as
 * a real category page rather than a navigation stub. The copy lives in the
 * message catalogs under `<namespace>.guide` so it is translated alongside the
 * rest of the page rather than hard-coded in English.
 *
 * Rendered as H2 + paragraphs + a definition-style list: the structure a
 * crawler can segment into passages, not a wall of text.
 */
export async function IndexGuide({
  namespace,
  slot = 'guide'
}: {
  namespace: 'products' | 'projects' | 'blog' | 'contact';
  /** Which block in the namespace to render; a namespace may carry several. */
  slot?: string;
}) {
  const t = await getTranslations(namespace);
  const guide = t.raw(slot) as
    | { title: string; body: string; items: { term: string; detail: string }[] }
    | undefined;
  if (!guide?.items?.length) return null;

  return (
    <section className="container mt-12 max-w-screen-2xl">
      <div className="rounded-2xl border border-sky-100/90 bg-gradient-to-br from-white via-sky-50/30 to-amber-50/25 p-6 shadow-sm md:p-10">
        <div className="max-w-3xl">
          <h2 className="mb-3 text-2xl font-bold tracking-tight text-brand-navy md:text-3xl">
            {guide.title}
          </h2>
          <p className="mb-8 text-sm leading-relaxed text-muted-foreground md:text-base">
            {guide.body}
          </p>
        </div>
        <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {guide.items.map((item, idx) => (
            <div
              key={item.term}
              className="rounded-xl border border-slate-200/75 bg-white/90 p-5 shadow-xs transition-all hover:border-sky-200 hover:shadow-md"
            >
              <dt className="mb-2 flex items-start gap-2.5 font-semibold text-brand-navy">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-100 text-[11px] font-bold text-brand-ocean">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{item.term}</span>
              </dt>
              <dd className="text-sm leading-relaxed text-muted-foreground">
                {item.detail}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
