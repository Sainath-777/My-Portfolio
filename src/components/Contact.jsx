"use client";

import { ChevronRight, Mail } from "lucide-react";
import Link from "next/link";
import useT from "../i18n/useT";

export default function Contact() {
  const txt = useT();

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-20 sm:px-6 md:pb-28 lg:px-8">
      <div className="flex flex-col gap-5 rounded-2xl border border-[#021C49]/15 bg-white p-6 dark:border-[#D4B98C]/25 dark:bg-[#021C49] sm:p-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 id="contact-title" className="text-3xl font-bold tracking-tight sm:text-4xl">{txt("nav.contact")}</h2>
          <p className="mt-2 max-w-prose text-[#021C49]/80 dark:text-[#FAF6F0]/80">{txt("contact.subtitle")}</p>
        </div>
        <Link
          href="/contact"
          className="group inline-flex min-h-11 w-fit shrink-0 items-center gap-2 rounded-lg bg-[#021C49] px-4 py-2 font-semibold text-[#FAF6F0] hover:bg-[#06265E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#021C49] dark:bg-[#D4B98C] dark:text-[#031334] dark:focus-visible:outline-[#D4B98C]"
        >
          <Mail size={17} aria-hidden="true" />
          Contact me
          <ChevronRight size={16} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-focus-visible:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
}
