"use client";

import { useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ExternalLink, Github } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import useT from "../i18n/useT";

const imageSizes = {
  feature: "(max-width: 1023px) 100vw, (max-width: 1279px) 60vw, 740px",
  supporting: "(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 620px",
  grid: "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 400px",
  list: "(max-width: 767px) 100vw, 240px",
};

const dateFormat = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

const subscribeNoop = () => () => {};
const useIsHydrated = () => useSyncExternalStore(subscribeNoop, () => true, () => false);

export default function ProjectCard({ project, viewMode = "grid", showExternalLinks = true }) {
  const txt = useT();
  const cardRef = useRef(null);
  const isHydrated = useIsHydrated();
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = isHydrated && prefersReducedMotion === false;
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 0.28, 0.72, 1], [44, 0, 0, -28]);
  const scale = useTransform(scrollYProgress, [0, 0.28, 0.72, 1], [0.88, 1, 1, 0.9]);
  const rotateX = useTransform(scrollYProgress, [0, 0.28, 0.72, 1], [6, 0, 0, -4.5]);
  const opacity = useTransform(scrollYProgress, [0, 0.24, 0.76, 1], [0.2, 1, 1, 0.24]);

  if (!project) return null;

  const { slug, cover, image, date, archiveYear, github, categoryContext } = project;
  const title = project.title?.en || project.title || txt("projects.card.untitled");
  const description = project.shortDesc?.en || project.shortDesc || project.description?.en || project.description;
  const category = project.category?.en || project.category || project.type;
  const imageSrc = cover?.src || image;
  const liveDemo = project.liveDemo || project.live || project.link?.en;
  const status = project.status?.trim().toLowerCase();
  const statusKey = status === "in-progress" ? "in-processing" : status;
  const statusText = status ? txt("projects.status." + statusKey) || txt("projects.status.completed") : "";
  const badge = [statusText, archiveYear].filter(Boolean).join(" · ");
  const dateValue = date ? new Date(date) : null;
  const dateLabel = dateValue && !Number.isNaN(dateValue.getTime()) ? dateFormat.format(dateValue) : "";
  const feature = viewMode === "feature";
  const list = viewMode === "list";
  const layout = feature
    ? "md:col-span-2 " + (imageSrc ? "lg:grid lg:grid-cols-[3fr_2fr]" : "")
    : list && imageSrc ? "md:flex-row md:items-center" : "";

  return (
    <motion.article
      ref={cardRef}
      style={
        shouldAnimate
          ? {
              transformPerspective: 1100,
              y,
              scale,
              rotateX,
              opacity,
            }
          : undefined
      }
      className={"group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#021C49]/15 bg-white hover:border-[#B99A68] focus-within:border-[#B99A68] motion-safe:transition-colors motion-safe:will-change-transform dark:border-[#D4B98C]/25 dark:bg-[#021C49] dark:hover:border-[#D4B98C] dark:focus-within:border-[#D4B98C] " + layout}
    >
      {imageSrc && (
        <div className={"relative aspect-video w-full shrink-0 overflow-hidden bg-[#FAF6F0] " +
          (list ? "md:m-4 md:w-56 md:rounded-lg" : "border-b border-[#021C49]/10 dark:border-[#D4B98C]/20") +
          (feature ? " lg:self-center lg:border-r lg:border-b-0" : "")}>
          <Image
            src={imageSrc}
            alt={cover?.alt || title}
            fill
            sizes={imageSizes[viewMode] || imageSizes.grid}
            className={cover ? "object-contain" : "object-cover"}
          />
        </div>
      )}

      <div className={"flex min-w-0 flex-1 flex-col p-5 sm:p-6 " + (feature ? "lg:justify-center lg:p-10" : "")}>
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-[#021C49]/80 dark:text-[#FAF6F0]/80">
          {category && <span className="font-semibold">{category}{categoryContext && <span className="font-normal"> ({categoryContext})</span>}</span>}
          {badge && <span className="rounded-full border border-[#021C49]/15 px-2.5 py-1 dark:border-[#D4B98C]/35">{badge}</span>}
          {dateLabel && <time dateTime={date}>{dateLabel}</time>}
        </div>

        <h3 className={"mt-2 leading-tight font-bold " + (feature ? "text-3xl lg:text-4xl" : "text-xl sm:text-2xl")}>{title}</h3>
        {description && (
          <p className={"mt-2 max-w-prose leading-relaxed text-[#021C49]/80 dark:text-[#FAF6F0]/80 " + (feature ? "text-base lg:text-lg" : "text-sm sm:text-base")}>
            {description}
          </p>
        )}

        <div className={"flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 text-sm " + (feature ? "" : "mt-auto")}>
          {slug && (
            <Link
              href={"/projects/" + slug}
              className="inline-flex min-h-9 items-center gap-2 font-semibold underline decoration-transparent underline-offset-4 after:absolute after:inset-0 after:content-[''] hover:decoration-current focus-visible:decoration-current"
            >
              {txt("projects.ui.viewDetails")} <span className="sr-only">{"for " + title}</span>
              <ChevronRight
                aria-hidden="true"
                size={16}
                className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-focus-within:translate-x-0.5"
              />
            </Link>
          )}
          {showExternalLinks && github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className="relative z-10 inline-flex min-h-9 items-center gap-1.5 underline underline-offset-4">
              <Github aria-hidden="true" size={15} />
              <span>GitHub<span className="sr-only">{" for " + title}</span></span>
            </a>
          )}
          {showExternalLinks && liveDemo && (
            <a href={liveDemo} target="_blank" rel="noopener noreferrer" className="relative z-10 inline-flex min-h-9 items-center gap-1.5 underline underline-offset-4">
              <ExternalLink aria-hidden="true" size={15} />
              <span>{txt("projects.card.liveDemo")}<span className="sr-only">{" for " + title}</span></span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
