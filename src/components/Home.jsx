"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDown, ChevronRight, FileText, Terminal } from "lucide-react";
import useT from "../i18n/useT";

export default function Home() {
  const txt = useT();
  const role = txt("home.role");
  const alternateRole = txt("home.alternateRole");
  const [typedRole, setTypedRole] = useState(role);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const roles = [role, alternateRole];
    let timer;
    let index = 0;
    let length = role.length;
    let erasing = true;

    function tick() {
      const current = roles[index];
      length += erasing ? -1 : 1;
      setTypedRole(current.slice(0, length));

      if (erasing && length === 0) {
        index = (index + 1) % roles.length;
        erasing = false;
        timer = window.setTimeout(tick, 240);
      } else if (!erasing && length === current.length) {
        erasing = true;
        timer = window.setTimeout(tick, 2300);
      } else {
        timer = window.setTimeout(tick, erasing ? 65 : 105);
      }
    }

    function reset() {
      window.clearTimeout(timer);
      index = 0;
      length = role.length;
      erasing = true;
      setTypedRole(role);
      if (!motion.matches) timer = window.setTimeout(tick, 2300);
    }

    reset();
    motion.addEventListener("change", reset);
    return () => {
      motion.removeEventListener("change", reset);
      window.clearTimeout(timer);
    };
  }, [role, alternateRole]);

  return (
    <section id="home" aria-labelledby="home-title" className="relative grid min-h-[min(35rem,76svh)] place-items-center px-4 pt-24 pb-12 sm:min-h-[min(46rem,90svh)] sm:px-8 sm:pt-28">
      <div className="pointer-events-none absolute inset-4 rounded-xl border border-[#D4B98C]/40 sm:inset-8" aria-hidden="true" />
      <div className="relative w-full min-w-0 max-w-4xl overflow-hidden rounded-2xl border border-royal-navy/10 bg-white/95 text-center shadow-xl dark:border-champagne-gold/20 dark:bg-royal-navy">
        <div aria-hidden="true" className="flex min-h-11 items-center gap-3 border-b border-royal-navy/10 bg-soft-ivory px-4 text-left font-mono text-xs text-royal-navy/80 dark:border-champagne-gold/20 dark:bg-deep-navy dark:text-soft-ivory/80 sm:px-6">
          <div className="flex shrink-0 items-center gap-1.5">
            <span className="size-2 rounded-full bg-royal-navy/65 dark:bg-soft-ivory/65" />
            <span className="size-2 rounded-full bg-muted-gold" />
            <span className="size-2 rounded-full bg-champagne-gold" />
          </div>
          <span className="truncate">sainath@dev:~/portfolio</span>
          <Terminal size={15} className="ml-auto shrink-0 text-royal-navy/60 dark:text-champagne-gold" />
        </div>
        <div className="px-5 pt-7 pb-8 sm:px-10 sm:pt-9 sm:pb-12">
          <p className="mb-3 inline-flex items-center justify-center gap-1.5 font-mono text-sm text-royal-navy/85 dark:text-soft-ivory/85 sm:text-base">
            <ChevronRight size={18} aria-hidden="true" className="text-muted-gold dark:text-champagne-gold" />
            {txt("home.greeting")}
          </p>
          <h1 id="home-title" className="break-words text-4xl font-bold tracking-tight text-royal-navy dark:text-soft-ivory sm:text-5xl lg:text-6xl">
            {txt("site.title")}
          </h1>
          <p className="mx-auto mt-5 max-w-xl rounded-lg border border-royal-navy/10 bg-soft-ivory px-2 py-2.5 text-royal-navy dark:border-champagne-gold/20 dark:bg-deep-navy dark:text-soft-ivory">
            <span className="sr-only">{role} and {alternateRole}</span>
            <code aria-hidden="true" className="inline-grid whitespace-nowrap text-left font-mono text-sm sm:text-base">
              <span className="invisible col-start-1 row-start-1 pr-[0.5ch] motion-reduce:pr-0">role = "{role.length >= alternateRole.length ? role : alternateRole}"</span>
              <span className="col-start-1 row-start-1">
                <span className="text-royal-navy/75 dark:text-soft-ivory/75">role = </span>
                <span className="font-semibold dark:text-champagne-gold">
                  "{typedRole}<span className="inline-block h-[0.8em] w-[0.5ch] bg-current align-baseline motion-reduce:hidden" />"
                </span>
              </span>
            </code>
          </p>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-royal-navy/80 dark:text-soft-ivory/85 sm:text-lg">
            {txt("home.intro")}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a href="#projects" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-royal-navy px-5 font-semibold text-white hover:bg-deep-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-navy dark:bg-champagne-gold dark:text-deep-navy dark:focus-visible:outline-champagne-gold">
              {txt("home.work")} <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a href="/Sainath_Resume.pdf" className="inline-flex min-h-11 items-center gap-2 rounded-lg px-4 font-semibold underline underline-offset-4">
              <FileText size={16} aria-hidden="true" /> {txt("home.resume")}
            </a>
            <Link href="/terminal" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-royal-navy/15 bg-soft-ivory px-4 font-mono text-sm font-semibold text-royal-navy hover:border-muted-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-navy dark:border-champagne-gold/25 dark:bg-deep-navy dark:text-champagne-gold dark:hover:border-champagne-gold dark:focus-visible:outline-champagne-gold">
              <Terminal size={15} aria-hidden="true" /> Terminal
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
