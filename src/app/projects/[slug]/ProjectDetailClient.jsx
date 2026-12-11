"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import useT from "../../../i18n/useT";
import content from "../../../i18n/content.json";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import ProjectCard from "../../../components/ProjectCard";
import BlurImage from "../../../components/BlurImage";
import { toEnglishProjectSlug } from "../../../lib/slugs";
import {
  ArrowLeft,
  Mail,
  Calendar,
  Code,
  ExternalLink,
  Github,
  ChevronLeft,
  ChevronRight,
  Globe,
  Share2,
  Twitter,
  Linkedin,
  Facebook,
  Link as LinkIcon,
} from "lucide-react";

export default function ProjectDetail() {
  const { slug } = useParams();
  const canonicalSlug = toEnglishProjectSlug(slug);
  const txt = useT();
  const topRef = useRef(null);

  // Share Functionality State
  const [copied, setCopied] = useState(false);
  const [currentUrl, setCurrentUrl] = useState("");

  // Keep sharing links in sync with project navigation.
  useEffect(() => {
    setCurrentUrl(typeof window !== "undefined" ? window.location.href : "");
  }, [canonicalSlug]);

  // Copy Link Handler
  const handleCopyLink = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const getProjectText = (field) => {
    if (!project) return "";
    const value = project[field];
    if (!value) return "";
    if (typeof value === 'object') return value.en || Object.values(value)[0];
    return value;
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    try {
      const d = new Date(dateString);
      if (isNaN(d.getTime())) return dateString;
      return d.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
      });
    } catch {
      return dateString;
    }
  };

  const getCategoryLabel = category => category?.en || category || "";

  const getTechLabel = (item) => {
    if (!item) return "";
    if (typeof item === 'object') {
      return item.en;
    }
    const normalizedKey = String(item).toLowerCase().replace(/[^a-z0-9]/g, "");
    const techDict = content.projects.tech;
    if (techDict && techDict[normalizedKey]) {
      const entry = techDict[normalizedKey];
      if (typeof entry === 'object') {
        return entry.en || item;
      }
      return entry;
    }
    return item;
  };

  const projects = content.projects.projectList;
  const index = projects.findIndex(p => p.slug === canonicalSlug || p.slug === slug);
  const project = projects[index];

  if (!project) return null;

  const prevProject = projects[index - 1];
  const nextProject = projects[index + 1];

  const relatedProjects = projects
    .filter(p => {
      const projectCategory = typeof p.category === 'object' ? p.category.en || Object.values(p.category)[0] : p.category;
      const currentCategory = typeof project.category === 'object' ? project.category.en || Object.values(project.category)[0] : project.category;
      return projectCategory === currentCategory && p.slug !== project.slug;
    })
    .slice(0, 3);

  const projectTitle = getProjectText('title');
  const projectDescription = getProjectText('description');
  const projectShortDesc = getProjectText('shortDesc');
  const projectImageNote = getProjectText('imageNote') || getProjectText('imageCaption');
  const caseStudySections = project.caseStudySections ?? [];
  const candidateCover = project.cover || (project.image && { src: project.image });
  const cover = candidateCover && !caseStudySections.some(({ figure }) => figure?.src === candidateCover.src)
    ? candidateCover
    : null;

  const projectCategory = getCategoryLabel(project.category);

  const rawStatus = (project.status || "").toLowerCase().trim();
  const statusKey = rawStatus === "in-progress" ? "in-processing" : rawStatus;

  const statusStyles = {
    "completed": {
      color: "bg-warm-ivory text-royal-navy dark:bg-deep-navy dark:text-champagne-gold border-muted-gold/35",
      dot: "bg-muted-gold"
    },
    "in-processing": {
      color: "bg-[#D4B98C]/15 text-[#B99A68] dark:text-[#D4B98C] border-[#D4B98C]/30",
      dot: "bg-[#D4B98C] animate-pulse"
    },
    "active": {
      color: "bg-[#D4B98C]/15 text-[#B99A68] dark:text-[#D4B98C] border-[#D4B98C]/30",
      dot: "bg-[#D4B98C] animate-pulse"
    },
    "planned": {
      color: "bg-[#021C49]/10 text-[#021C49] dark:text-[#FAF6F0] border-[#021C49]/15 dark:border-white/20",
      dot: "bg-[#021C49] dark:bg-white"
    }
  };

  const statusData = statusStyles[statusKey === "archived" ? "planned" : statusKey] || statusStyles.completed;
  const statusLabel = txt(`projects.status.${statusKey}`) || txt("projects.status.completed");
  const translatedStatus = project.archiveYear ? [statusLabel, project.archiveYear].join(" · ") : statusLabel;

  // Encoded strings for social sharing
  const encodedUrl = encodeURIComponent(currentUrl);
  const encodedTitle = encodeURIComponent(`Check out this project: ${projectTitle}`);

  return (
    <>
      <div ref={topRef} style={{ position: 'absolute', top: 0, left: 0, width: 1, height: 1 }} />

      <Navbar />

      <main id="main-content" tabIndex={-1} className="min-h-screen bg-[#F3E8DC] dark:bg-[#031334] text-[#021C49] dark:text-[#FAF6F0] overflow-x-hidden">
        {/* Hero Section */}
        <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 pt-20 pb-12 sm:pt-24 sm:pb-16 md:py-20 lg:py-24">
          {/* Ambient Background Glows */}
          <div className="absolute inset-0 -z-10 opacity-30 dark:opacity-20 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-[#D4B98C]/25 rounded-full filter blur-3xl"></div>
            <div className="absolute top-1/3 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-[#021C49]/15 dark:bg-[#021C49]/40 rounded-full filter blur-3xl"></div>
            <div className="absolute -bottom-8 left-1/2 w-72 sm:w-96 h-72 sm:h-96 bg-[#B99A68]/20 rounded-full filter blur-3xl"></div>
          </div>

          <div className="max-w-6xl mx-auto">
            {/* Breadcrumb */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm pt-4 sm:pt-6 md:pt-8 mb-6 sm:mb-8 text-[#021C49]/60 dark:text-[#FAF6F0]/60 leading-normal"
            >
              <Link href="/" className="hover:text-[#021C49] dark:hover:text-[#D4B98C] transition-colors shrink-0">
                {txt("nav.home")}
              </Link>
              <ChevronRight size={14} className="text-[#D4B98C]/70 shrink-0" />
              <Link href="/projects" className="hover:text-[#021C49] dark:hover:text-[#D4B98C] transition-colors shrink-0">
                {txt("nav.projects")}
              </Link>
              <ChevronRight size={14} className="text-[#D4B98C]/70 shrink-0" />
              <span className="font-semibold text-[#021C49] dark:text-[#FAF6F0] truncate max-w-[160px] xs:max-w-[220px] sm:max-w-xs md:max-w-md lg:max-w-none">
                {projectTitle}
              </span>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
              {/* Main Content */}
              <div className="lg:col-span-2 min-w-0">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  {/* Category, Status & Date Header */}
                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 mb-4 sm:mb-6">
                    <p className="font-semibold text-royal-navy/75 dark:text-soft-ivory/75">{projectCategory}{project.categoryContext && " (" + project.categoryContext + ")"}</p>

                    {rawStatus && (<span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${statusData.color}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${statusData.dot}`} />
                      <span>{translatedStatus}</span>
                    </span>)}

                    {project.date && <div className="flex items-center gap-1.5 font-medium text-[#021C49]/60 dark:text-[#FAF6F0]/60 text-xs sm:text-sm ml-auto sm:ml-0">
                      <Calendar size={13} className="text-[#B99A68] dark:text-[#D4B98C]" />
                      <span>{formatDate(project.date)}</span>
                    </div>}
                  </div>

                  {/* Title */}
                  <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 sm:mb-6 leading-tight sm:leading-snug text-[#021C49] dark:text-[#FAF6F0] break-words tracking-tight">
                    {projectTitle}
                  </h1>

                  {/* Short Description */}
                  <p className="text-base sm:text-lg md:text-xl mb-8 sm:mb-10 leading-relaxed text-[#021C49]/80 dark:text-[#FAF6F0]/80">
                    {projectShortDesc}
                  </p>

                  {cover && (
                    <figure className="mb-8 sm:mb-12">
                      <div className="relative aspect-video overflow-hidden rounded-xl border border-royal-navy/15 bg-soft-ivory dark:border-champagne-gold/25 dark:bg-deep-navy">
                        <Image
                          src={cover.src}
                          alt={cover.alt || projectTitle}
                          fill
                          preload
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 800px"
                          className="object-contain"
                        />
                      </div>
                      {projectImageNote && <figcaption className="mt-2 text-sm text-royal-navy/75 dark:text-soft-ivory/75">{projectImageNote}</figcaption>}
                    </figure>
                  )}

                  {/* Full Description */}
                  <div className="mb-8 sm:mb-12">
                    <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-5 flex items-center gap-2 text-[#021C49] dark:text-[#FAF6F0]">
                      <div className="w-1.5 h-5 sm:h-6 bg-[#B99A68] dark:bg-[#D4B98C] rounded-full"></div>
                      <span>{txt("projects.detail.ui.overview")}</span>
                    </h2>
                    <p className="leading-relaxed text-base sm:text-lg text-[#021C49]/80 dark:text-[#FAF6F0]/80 whitespace-pre-line">
                      {projectDescription}
                    </p>
                  </div>

                  {caseStudySections.map(({ id, title, body, source, workflow, figure }) => (
                    <section key={id} aria-labelledby={`case-${id}`} className="mb-8 border-t border-[#021C49]/10 pt-5 dark:border-[#D4B98C]/20 sm:mb-10 sm:pt-6">
                      <h2 id={`case-${id}`} className="mb-3 text-xl font-bold text-[#021C49] dark:text-[#FAF6F0] sm:text-2xl">
                        {title.en}
                      </h2>
                      <p className="text-base leading-relaxed text-[#021C49]/80 dark:text-[#FAF6F0]/80 sm:text-lg">
                        {body.en}
                      </p>
                      {source && (
                        <a href={source.href} className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-sm font-semibold underline decoration-muted-gold underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4">
                          <Code size={17} aria-hidden="true" />
                          {source.label}
                        </a>
                      )}
                      {figure && (
                        <figure className="mt-5">
                          <Image
                            src={figure.src}
                            alt={figure.alt}
                            width={figure.width}
                            height={figure.height}
                            unoptimized
                            className="h-auto w-full rounded-xl border border-[#021C49]/10 dark:border-[#D4B98C]/20"
                          />
                          <figcaption className="mt-3 text-sm leading-relaxed text-[#021C49]/80 dark:text-[#FAF6F0]/80">
                            {figure.caption}
                          </figcaption>
                        </figure>
                      )}
                      {workflow?.length > 0 && (
                        <ol role="list" className="mt-5 grid gap-y-3 md:grid-cols-4">
                          {workflow.map(({ title: label, detail: summary }, index) => (
                            <li key={label.en} className="relative border-t border-[#B99A68]/60 py-3 pr-7">
                              <span className="mb-1 block font-semibold text-[#021C49] dark:text-[#FAF6F0]">
                                {label.en}
                              </span>
                              <span className="block text-sm leading-relaxed text-[#021C49]/80 dark:text-[#FAF6F0]/80">
                                {summary.en}
                              </span>
                              {index < workflow.length - 1 && (
                                <ChevronRight aria-hidden="true" size={14} className="absolute right-2 top-4 rotate-90 text-[#021C49]/55 dark:text-[#D4B98C] md:rotate-0" />
                              )}
                            </li>
                          ))}
                        </ol>
                      )}
                    </section>
                  ))}

                  {/* Technology Stack */}
                  {project.tech && project.tech.length > 0 && (
                    <div className="mb-8 sm:mb-10">
                      <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-5 flex items-center gap-2 text-[#021C49] dark:text-[#FAF6F0]">
                        <div className="w-1.5 h-5 sm:h-6 bg-[#021C49] dark:bg-[#D4B98C] rounded-full"></div>
                        <span>{txt("projects.detail.ui.techStack")}</span>
                      </h2>
                      <div className="flex flex-wrap gap-2 sm:gap-3">
                        {project.tech.map((tech, i) => (
                          <motion.span
                            key={i}
                            initial={{ opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.25, delay: i * 0.03 }}
                            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold shadow-xs border border-[#021C49]/10 dark:border-[#D4B98C]/25 bg-[#FAF6F0] dark:bg-[#021C49] text-[#021C49] dark:text-[#FAF6F0] hover:border-[#D4B98C]/50 transition-colors"
                          >
                            <Code size={13} className="text-[#B99A68] dark:text-[#D4B98C]" />
                            <span>{getTechLabel(tech)}</span>
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.skills?.length > 0 && (
                    <section aria-labelledby="project-skills" className="mb-8 sm:mb-10">
                      <h2 id="project-skills" className="mb-3 text-xl font-bold sm:mb-4 sm:text-2xl">Skills demonstrated</h2>
                      <ul className="grid list-disc gap-x-6 gap-y-2 pl-5 text-sm leading-relaxed text-[#021C49]/80 dark:text-[#FAF6F0]/80 sm:grid-cols-2 sm:text-base">
                        {project.skills.map((skill) => <li key={skill}>{skill}</li>)}
                      </ul>
                    </section>
                  )}

                  {/* Share Section */}
                  <div className="mb-8 sm:mb-10 pt-6 sm:pt-8 pb-4 border-t border-b border-[#021C49]/10 dark:border-[#D4B98C]/15">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4 justify-between">
                      <h3 className="text-base sm:text-lg font-bold flex items-center gap-2 text-[#021C49] dark:text-[#FAF6F0]">
                        <Share2 size={18} className="text-[#B99A68] dark:text-[#D4B98C]" />
                        <span>{txt("projects.detail.ui.share")}</span>
                      </h3>

                      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                        {/* LinkedIn */}
                        <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}`} target="_blank" rel="noopener noreferrer"
                          className="w-10 h-10 flex items-center justify-center rounded-full border border-[#021C49]/10 dark:border-[#D4B98C]/20 bg-[#FAF6F0] dark:bg-[#021C49] text-[#021C49] dark:text-[#FAF6F0] hover:bg-[#0A66C2] hover:text-white transition-all duration-300"
                          aria-label={txt("projects.detail.ui.shareLinkedIn")}>
                          <Linkedin size={17} />
                        </a>
                        {/* Twitter / X */}
                        <a href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`} target="_blank" rel="noopener noreferrer"
                          className="w-10 h-10 flex items-center justify-center rounded-full border border-[#021C49]/10 dark:border-[#D4B98C]/20 bg-[#FAF6F0] dark:bg-[#021C49] text-[#021C49] dark:text-[#FAF6F0] hover:bg-[#021C49] hover:text-[#F3E8DC] dark:hover:bg-white dark:hover:text-[#021C49] transition-all duration-300"
                          aria-label={txt("projects.detail.ui.shareTwitter")}>
                          <Twitter size={17} />
                        </a>
                        {/* Facebook */}
                        <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noopener noreferrer"
                          className="w-10 h-10 flex items-center justify-center rounded-full border border-[#021C49]/10 dark:border-[#D4B98C]/20 bg-[#FAF6F0] dark:bg-[#021C49] text-[#021C49] dark:text-[#FAF6F0] hover:bg-[#1877F2] hover:text-white transition-all duration-300"
                          aria-label={txt("projects.detail.ui.shareFacebook")}>
                          <Facebook size={17} />
                        </a>
                        {/* Copy Link */}
                        <button onClick={handleCopyLink}
                          className="h-10 px-3.5 sm:px-4 flex items-center gap-2 rounded-full font-medium text-xs sm:text-sm border border-[#021C49]/10 dark:border-[#D4B98C]/20 bg-[#FAF6F0] dark:bg-[#021C49] text-[#021C49] dark:text-[#FAF6F0] hover:border-[#D4B98C]/50 transition-all duration-300 cursor-pointer"
                          aria-label={txt("projects.detail.ui.copyLink")}>
                          <LinkIcon size={15} aria-hidden="true" className="text-muted-gold dark:text-champagne-gold" />
                          <span>
                            {copied ? txt("projects.detail.ui.copied") : txt("projects.detail.ui.copyLink")}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Project Links / Action CTA */}
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group w-full sm:w-auto sm:flex-1 inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5
                                   font-semibold text-sm sm:text-base rounded-xl border border-[#021C49]/20 dark:border-[#D4B98C]/30
                                   bg-white dark:bg-[#021C49] text-[#021C49] dark:text-[#FAF6F0]
                                   hover:bg-[#021C49]/5 dark:hover:bg-white/5 hover:shadow-xl hover:-translate-y-0.5
                                   transition-all duration-300 text-center"
                      >
                        <Github size={18} />
                        <span>{txt("projects.detail.github")}</span>
                      </a>
                    )}

                    {project.live ? (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group w-full sm:w-auto sm:flex-1 inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5
                                   bg-[#021C49] hover:bg-[#031334] text-[#F3E8DC] dark:bg-[#D4B98C] dark:hover:bg-[#B99A68] dark:text-[#021C49]
                                   font-semibold text-sm sm:text-base rounded-xl shadow-md shadow-[#021C49]/15 dark:shadow-[#D4B98C]/10 hover:-translate-y-0.5
                                   transition-all duration-300 text-center"
                      >
                        <Globe size={18} />
                        <span>{txt("projects.detail.live")}</span>
                        <ExternalLink size={15} className="group-hover:translate-x-0.5 transition-transform" />
                      </a>
                    ) : caseStudySections.length === 0 ? (
                      <Link
                        href="/contact"
                        className="group w-full sm:w-auto sm:flex-1 inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5
                                   rounded-xl bg-[#021C49]/10 text-[#021C49] dark:bg-[#D4B98C]/15 dark:text-[#D4B98C]
                                   border border-[#021C49]/20 dark:border-[#D4B98C]/30 hover:bg-[#021C49] hover:text-[#F3E8DC]
                                   dark:hover:bg-[#D4B98C] dark:hover:text-[#021C49] font-semibold text-sm sm:text-base
                                   transition-all duration-300 text-center"
                      >
                        <Mail size={16} />
                        <span>{txt("projects.detail.ui.inquire")}</span>
                        <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </Link>
                    ) : null}
                  </div>
                </motion.div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1 min-w-0">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="lg:sticky lg:top-28 rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-7 border bg-[#FAF6F0] dark:bg-[#021C49] border-[#021C49]/10 dark:border-[#D4B98C]/20"
                >
                  <h3 className="text-base sm:text-lg font-bold mb-4 sm:mb-5 flex items-center gap-2 border-b pb-3.5 sm:pb-4 text-[#021C49] dark:text-[#FAF6F0] border-[#021C49]/10 dark:border-[#D4B98C]/15">
                    <span>{txt("projects.detail.ui.details.title")}</span>
                  </h3>

                  {/* Responsive grid for sidebar contents on tablet */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-5">
                    {/* Status */}
                    {rawStatus && <div>
                      <h4 className="text-[11px] sm:text-xs  font-semibold mb-1 sm:mb-1.5 text-[#B99A68] dark:text-[#D4B98C]">
                        {txt("projects.detail.ui.details.status")}
                      </h4>
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${statusData.color}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${statusData.dot}`} />
                        <span>{translatedStatus}</span>
                      </span>
                    </div>}

                    {/* Category */}
                    <div>
                      <h4 className="text-[11px] sm:text-xs  font-semibold mb-1 text-[#B99A68] dark:text-[#D4B98C]">
                        {txt("projects.detail.ui.details.category")}
                      </h4>
                      <p className="font-semibold text-sm sm:text-base text-[#021C49] dark:text-[#FAF6F0]">
                        {projectCategory}
                      </p>
                    </div>

                    {/* Date */}
                    {project.date && <div>
                      <h4 className="text-[11px] sm:text-xs  font-semibold mb-1 text-[#B99A68] dark:text-[#D4B98C]">
                        {txt("projects.detail.ui.details.date")}
                      </h4>
                      <p className="font-medium flex items-center gap-2 text-xs sm:text-sm text-[#021C49] dark:text-[#FAF6F0]">
                        <Calendar size={14} className="text-[#B99A68] dark:text-[#D4B98C]" />
                        <span>{formatDate(project.date)}</span>
                      </p>
                    </div>}

                    {/* Quick CTA inside sidebar */}
                    {caseStudySections.length === 0 && <div className="pt-3.5 sm:pt-4 border-t border-[#021C49]/10 dark:border-[#D4B98C]/15 sm:col-span-2 lg:col-span-1">
                      <Link
                        href="/contact"
                        className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#021C49] hover:bg-[#031334] text-[#F3E8DC] dark:bg-[#D4B98C] dark:hover:bg-[#B99A68] dark:text-[#021C49] font-medium text-xs sm:text-sm shadow-sm transition-colors text-center"
                      >
                        <Mail size={14} />
                        <span>{txt("projects.detail.ui.details.startSimilar")}</span>
                      </Link>
                    </div>}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation Between Projects with Thumbnails */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto py-8 sm:py-12 border-t border-[#021C49]/10 dark:border-[#D4B98C]/15">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="group flex items-center gap-3 sm:gap-4 p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border transition-all duration-300 bg-[#FAF6F0] dark:bg-[#021C49] border-[#021C49]/10 dark:border-[#D4B98C]/20 hover:border-[#D4B98C]/40 min-w-0"
              >
                <div className="p-2 sm:p-2.5 rounded-lg sm:rounded-xl shrink-0 transition-colors bg-white dark:bg-[#031334] text-[#021C49] dark:text-[#FAF6F0] group-hover:bg-[#D4B98C]/20 group-hover:text-[#021C49] dark:group-hover:text-[#D4B98C]">
                  <ChevronLeft size={18} />
                </div>
                {prevProject.image && (
                  <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl overflow-hidden bg-white dark:bg-[#031334] relative shrink-0 border border-[#021C49]/10 dark:border-[#D4B98C]/20">
                    <BlurImage src={prevProject.image} alt="" fill sizes="60px" className="object-cover group-hover:scale-105 transition-transform" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] sm:text-[11px] font-bold  mb-0.5 text-[#B99A68] dark:text-[#D4B98C]">
                    {txt("projects.detail.previous")}
                  </p>
                  <h3 className="font-bold text-xs sm:text-sm md:text-base truncate text-[#021C49] dark:text-[#FAF6F0] group-hover:text-[#B99A68] dark:group-hover:text-[#D4B98C] transition-colors">
                    {typeof prevProject.title === 'object'
                      ? prevProject.title.en || prevProject.title
                      : prevProject.title}
                  </h3>
                </div>
              </Link>
            ) : <div className="hidden sm:block"></div>}

            {nextProject ? (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group flex items-center justify-end gap-3 sm:gap-4 p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border transition-all duration-300 text-right bg-[#FAF6F0] dark:bg-[#021C49] border-[#021C49]/10 dark:border-[#D4B98C]/20 hover:border-[#D4B98C]/40 min-w-0"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] sm:text-[11px] font-bold  mb-0.5 text-[#B99A68] dark:text-[#D4B98C]">
                    {txt("projects.detail.next")}
                  </p>
                  <h3 className="font-bold text-xs sm:text-sm md:text-base truncate text-[#021C49] dark:text-[#FAF6F0] group-hover:text-[#B99A68] dark:group-hover:text-[#D4B98C] transition-colors">
                    {typeof nextProject.title === 'object'
                      ? nextProject.title.en || nextProject.title
                      : nextProject.title}
                  </h3>
                </div>
                {nextProject.image && (
                  <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl overflow-hidden bg-white dark:bg-[#031334] relative shrink-0 border border-[#021C49]/10 dark:border-[#D4B98C]/20">
                    <BlurImage src={nextProject.image} alt="" fill sizes="60px" className="object-cover group-hover:scale-105 transition-transform" />
                  </div>
                )}
                <div className="p-2 sm:p-2.5 rounded-lg sm:rounded-xl shrink-0 transition-colors bg-white dark:bg-[#031334] text-[#021C49] dark:text-[#FAF6F0] group-hover:bg-[#D4B98C]/20 group-hover:text-[#021C49] dark:group-hover:text-[#D4B98C]">
                  <ChevronRight size={18} />
                </div>
              </Link>
            ) : <div className="hidden sm:block"></div>}
          </div>
        </section>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto py-12 sm:py-16 md:py-20 border-t border-[#021C49]/10 dark:border-[#D4B98C]/15">
            <div className="text-center mb-8 sm:mb-12 md:mb-14">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-2.5 sm:mb-4 text-[#021C49] dark:text-[#FAF6F0]">
                {txt("projects.detail.related")}
              </h2>
              <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-[#021C49]/70 dark:text-[#FAF6F0]/70">
                {txt("projects.detail.ui.relatedDesc")}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
              {relatedProjects.map((relatedProject) => (
                <ProjectCard
                  key={relatedProject.slug}
                  project={relatedProject}
                  viewMode="grid"
                />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}
