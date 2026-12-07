import Link from "next/link";
import content from "../i18n/content.json";

export default function Experience() {
  const { title, items } = content.experience;

  return (
    <section id="experience" aria-labelledby="experience-title" className="mx-auto grid max-w-7xl scroll-mt-24 gap-6 px-4 pb-20 sm:px-6 md:pb-28 lg:grid-cols-[1fr_2fr] lg:gap-12 lg:px-8">
      <h2 id="experience-title" className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{title.en}</h2>
      <ol className="divide-y divide-royal-navy/15 border-y border-royal-navy/15 dark:divide-champagne-gold/25 dark:border-champagne-gold/25">
        {items.map(({ role, company, duration, description, technologies, current }) => (
          <li key={role.en + company.en} className="grid gap-x-5 gap-y-1.5 py-5 sm:grid-cols-[5.5rem_1fr] sm:py-6">
            <p className="font-mono text-sm text-royal-navy/75 dark:text-soft-ivory/75">{duration?.en}{current && " · Present"}</p>
            <div className="min-w-0">
              <h3 className="text-xl font-bold leading-snug">{role.en}</h3>
              <p className="mt-1 font-semibold">
                {company.en === "Doc2U" ? <Link href="/projects/doc2u" className="underline decoration-current/40 underline-offset-4 hover:decoration-current">{company.en}</Link> : company.en}
              </p>
              {description?.en && <p className="mt-2 leading-relaxed text-royal-navy/80 dark:text-soft-ivory/80">{description.en}</p>}
              {technologies?.en && <p className="mt-3 font-mono text-xs leading-relaxed text-royal-navy/75 dark:text-soft-ivory/75">{technologies.en}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
