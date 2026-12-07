import content from "../i18n/content.json";

export default function Education() {
  const { title, items } = content.education;

  return (
    <section id="education" aria-labelledby="education-title" className="mx-auto grid max-w-7xl scroll-mt-24 gap-6 px-4 pb-20 sm:px-6 md:pb-28 lg:grid-cols-[1fr_2fr] lg:gap-12 lg:px-8">
      <h2 id="education-title" className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{title.en}</h2>
      <ol className="divide-y divide-royal-navy/15 border-y border-royal-navy/15 dark:divide-champagne-gold/25 dark:border-champagne-gold/25">
        {items.map(({ title, place, year, score, description }) => (
          <li key={title.en} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-1.5 py-5 sm:gap-x-6 sm:py-6">
            <div className="min-w-0">
              <h3 className="break-words text-lg font-bold leading-snug sm:text-xl">{title.en}</h3>
              <p className="mt-1 text-royal-navy/80 dark:text-soft-ivory/80">{place.en}</p>
              {year?.en && <p className="mt-2 font-mono text-sm text-royal-navy/75 dark:text-soft-ivory/75">{year.en}</p>}
              {description?.en && <p className="mt-2 leading-relaxed text-royal-navy/80 dark:text-soft-ivory/80">{description.en}</p>}
            </div>
            {score?.en && <p className="whitespace-nowrap rounded-lg bg-soft-ivory px-2.5 py-1 text-sm font-bold tabular-nums dark:bg-royal-navy sm:text-base">{score.en}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}
