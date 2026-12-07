"use client";

import Image from "next/image";
import useT from "../i18n/useT";

export default function About() {
  const txt = useT();

  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl scroll-mt-20 px-6 pt-8 pb-16 sm:pb-24">
      <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:gap-12 lg:gap-20">
        <div>
          <h2 id="about-title" className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{txt("about.title")}</h2>
          <div className="max-w-prose space-y-4 text-lg leading-relaxed text-[#021C49]/80 dark:text-[#FAF6F0]/85">
            <p>{txt("about.description")}</p>
            <p>{txt("about.projectFocus")}</p>
          </div>
        </div>
        <figure className="w-full max-w-60 justify-self-center rounded-3xl border border-[#B99A68]/45 bg-white/70 p-2.5 shadow-sm dark:border-[#D4B98C]/30 dark:bg-[#021C49] md:max-w-xs">
          <Image src="/sainath-portrait.png" alt={`Illustrated portrait of ${txt("site.title")}`} width={1122} height={1402} sizes="(min-width: 768px) 320px, 240px" className="h-auto w-full rounded-2xl" />
        </figure>
      </div>
    </section>
  );
}
