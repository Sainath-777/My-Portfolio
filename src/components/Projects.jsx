"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import content from "../i18n/content.json";
import useT from "../i18n/useT";
import ProjectCard from "./ProjectCard";

const featuredProjects = content.projects.projectList.filter(project => project.title?.en).slice(0, 3);

export default function Projects() {
  const txt = useT();

  return (
    <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-12 sm:px-6 md:pb-16 lg:px-8">
      <header className="mb-6 sm:mb-8">
        <h2 id="projects-title" className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          {txt("projects.title")}
        </h2>
      </header>

      {featuredProjects.length > 0 ? (
        <>
          <div className="grid gap-5 md:grid-cols-2 md:gap-6">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                viewMode={index === 0 ? "feature" : "supporting"}
                showExternalLinks={false}
              />
            ))}
          </div>
          <div className="mt-7 flex justify-center sm:mt-8">
            <Link
              href="/projects"
              className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-royal-navy px-5 py-2.5 font-semibold text-white hover:bg-deep-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-navy dark:bg-champagne-gold dark:text-deep-navy dark:hover:bg-warm-ivory dark:focus-visible:outline-champagne-gold"
            >
              {txt("projects.ui.viewAllProjects")}
              <ChevronRight aria-hidden="true" size={16} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-focus-visible:translate-x-0.5" />
            </Link>
          </div>
        </>
      ) : (
        <p className="text-[#021C49]/80 dark:text-[#FAF6F0]/80">{txt("projects.ui.noProjects")}</p>
      )}
    </section>
  );
}
