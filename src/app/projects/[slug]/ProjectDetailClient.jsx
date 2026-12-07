"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import ProjectCard from "../../../components/ProjectCard";
import BlurImage from "../../../components/BlurImage";
import NoProjectsIllustration from "../../../icons/NoProjectsIllustration";
import { useTheme } from "../../../context/ThemeContext";
import { getProjectSlug, toEnglishProjectSlug } from "../../../lib/slugs";
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  Calendar,
  Code,
  ExternalLink,
  Github,
  ChevronLeft,
  ChevronRight,
  Tag,
  Globe,
  Share2,
  Twitter,
  Linkedin,
  Facebook,
  Link as LinkIcon,
  Check,
  Sparkles
} from "lucide-react";

export default function ProjectDetail() {
  const { slug } = useParams();
  const canonicalSlug = toEnglishProjectSlug(slug);
  const prevSlugRef = useRef(canonicalSlug);
  const { t, i18n } = useTranslation();
  const { dark } = useTheme();
  const topRef = useRef(null);

  // Share Functionality State
  const [copied, setCopied] = useState(false);
  const [currentUrl, setCurrentUrl] = useState("");

  // Set Current URL & Scroll to top only on genuine project navigation (not on language toggle)
  useEffect(() => {
    setCurrentUrl(typeof window !== "undefined" ? window.location.href : "");

    if (prevSlugRef.current !== canonicalSlug) {
      prevSlugRef.current = canonicalSlug;
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }, [canonicalSlug]);

  // Copy Link Handler
  const handleCopyLink = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const txt = (key) => {
    const val = t(key, { returnObjects: true });
    if (!val) return "";

    if (typeof val === 'object' && val !== null) {
      return val[i18n.language] || val.en || Object.values(val)[0];
    }

    return typeof val === 'string' && val !== key ? val : "";
  };

  const getProjectText = (field) => {
    if (!project) return "";
    const value = project[field];
    if (!value) return "";
    if (typeof value === 'object' && value[i18n.language]) return value[i18n.language];
    if (typeof value === 'object') return value.en || Object.values(value)[0];
    return value;
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    try {
      const d = new Date(dateString);
      if (isNaN(d.getTime())) return dateString;
      return d.toLocaleDateString(i18n.language === "ta" ? "ta-IN" : "en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
      });
    } catch {
      return dateString;
    }
  };

  const getCategoryLabel = (cat) => {
    if (!cat) return "";
    if (typeof cat === 'object') {
      return cat[i18n.language] || cat.en || Object.values(cat)[0];
    }
    const normalizedKey = String(cat).toLowerCase().replace(/[^a-z0-9]/g, "");
    const filters = t("projects.filters", { returnObjects: true });
    if (filters && filters[normalizedKey]) {
      const entry = filters[normalizedKey];
      return typeof entry === 'object' ? (entry[i18n.language] || entry.en) : entry;
    }
    return cat;
  };

  const getTechLabel = (item) => {
    if (!item) return "";
    if (typeof item === 'object') {
      return item[i18n.language] || item.en;
    }
    const normalizedKey = String(item).toLowerCase().replace(/[^a-z0-9]/g, "");
    const techDict = t("projects.tech", { returnObjects: true });
    if (techDict && techDict[normalizedKey]) {
      const entry = techDict[normalizedKey];
      if (typeof entry === 'object') {
        return entry[i18n.language] || entry.en || item;
      }
      return entry;
    }
    return item;
  };

  const rawProjects = t("projects.projectList", { returnObjects: true }) || [];
  const projects = [...rawProjects].sort((a, b) => new Date(b.date) - new Date(a.date));
  const index = projects.findIndex(p => p.slug === canonicalSlug || p.slug === slug);
  const project = projects[index];

  // Dynamic document title
  useEffect(() => {
    if (typeof document !== "undefined" && project) {
      const title = typeof project.title === 'object' ? (project.title[i18n.language] || project.title.en) : project.title;
      const site = txt("site.title");
      document.title = `${title} | ${site}`;
    }
  }, [project, i18n.language]);

  // Auto-normalize address bar if visiting with alternate language slug
  useEffect(() => {
    if (typeof window !== "undefined" && project) {
      try {
        const decodedPath = decodeURIComponent(window.location.pathname);
        const isTamil = i18n.language === "ta";
        if (isTamil && (decodedPath === `/திட்டங்கள்/${project.slug}` || decodedPath.startsWith("/திட்டங்கள்/"))) {
          const tamilSlug = getProjectSlug(project.slug, "ta");
          const expectedPath = `/திட்டங்கள்/${tamilSlug}`;
          if (decodedPath !== expectedPath) {
            window.history.replaceState(null, "", expectedPath + window.location.search + window.location.hash);
            setCurrentUrl(window.location.href);
          }
        } else if (!isTamil && decodedPath.startsWith("/projects/")) {
          const expectedPath = `/projects/${project.slug}`;
          if (decodedPath !== expectedPath) {
            window.history.replaceState(null, "", expectedPath + window.location.search + window.location.hash);
            setCurrentUrl(window.location.href);
          }
        }
      } catch { }
    }
  }, [project, i18n.language]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col justify-between bg-[#F3E8DC] dark:bg-[#031334] text-[#021C49] dark:text-[#FAF6F0] transition-colors duration-300 relative overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[550px] h-[320px] sm:h-[550px] bg-[#D4B98C]/15 dark:bg-[#D4B98C]/10 rounded-full blur-[100px] sm:blur-[120px] pointer-events-none" />
        <div className="absolute top-1/2 right-1/4 w-[280px] sm:w-[400px] h-[280px] sm:h-[400px] bg-[#021C49]/10 dark:bg-[#021C49]/40 rounded-full blur-[90px] pointer-events-none" />

        <Navbar />

        <main className="flex-1 flex items-center justify-center px-4 py-20 sm:py-28 md:py-32 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl w-full text-center space-y-5 sm:space-y-6"
          >
            {/* Themed Illustration */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="flex justify-center -my-2 sm:my-0"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-[#D4B98C]/20 dark:bg-[#D4B98C]/15 rounded-full blur-2xl -z-10 transform scale-75" />
                <NoProjectsIllustration className="w-48 sm:w-64 md:w-80 h-auto drop-shadow-sm select-none mx-auto" />
              </div>
            </motion.div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#021C49] dark:text-[#FAF6F0] break-words">
              {txt("projects.detail.notFound")}
            </h1>

            <p className="text-[#021C49]/75 dark:text-[#FAF6F0]/75 text-xs sm:text-sm md:text-base max-w-md mx-auto leading-relaxed">
              {txt("projects.detail.ui.notFoundDesc")}
            </p>

            <div className="pt-2">
              <Link
                href={i18n.language === "ta" ? "/திட்டங்கள்" : "/projects"}
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-[#021C49] hover:bg-[#031334] text-[#F3E8DC] dark:bg-[#D4B98C] dark:hover:bg-[#B99A68] dark:text-[#021C49] rounded-xl font-semibold text-xs sm:text-sm shadow-md hover:shadow-lg active:scale-95 transition-all"
              >
                <ArrowLeft size={16} />
                <span>{txt("projects.detail.back")}</span>
              </Link>
            </div>
          </motion.div>
        </main>

        <Footer />
      </div>
    );
  }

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

  const projectCategory = getCategoryLabel(project.category);

  const rawStatus = (project.status || "").toLowerCase().trim();
  const statusKey = rawStatus === "in-progress" ? "in-processing" : rawStatus;

  const statusStyles = {
    "completed": {
      color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
      dot: "bg-emerald-500"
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

      <main className="min-h-screen bg-[#F3E8DC] dark:bg-[#031334] text-[#021C49] dark:text-[#FAF6F0] overflow-x-hidden">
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
              <Link href={i18n.language === "ta" ? "/திட்டங்கள்" : "/projects"} className="hover:text-[#021C49] dark:hover:text-[#D4B98C] transition-colors shrink-0">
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
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  {/* Category, Status & Date Header */}
                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 mb-4 sm:mb-6">
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium shadow-xs bg-white/80 dark:bg-[#021C49]/90 border border-[#D4B98C]/30 text-[#021C49] dark:text-[#D4B98C]">
                      <Tag size={13} className="text-[#B99A68] dark:text-[#D4B98C]" />
                      <span>{projectCategory}</span>
                    </div>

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

                  {/* Browser Mockup Image Frame */}
                  {project.image && (
                    <div className="mb-8 sm:mb-12">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl border border-[#021C49]/15 dark:border-[#D4B98C]/25 bg-[#FAF6F0] dark:bg-[#021C49]"
                      >
                        {/* Window Top Bar */}
                        <div className="flex items-center justify-between gap-2 px-3 sm:px-4 py-2.5 sm:py-3 bg-white dark:bg-[#031334] border-b border-[#021C49]/10 dark:border-[#D4B98C]/20">
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500/80 inline-block" />
                            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-amber-500/80 inline-block" />
                            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-500/80 inline-block" />
                          </div>
                          <div className="mx-auto flex items-center justify-center px-2.5 sm:px-4 py-0.5 sm:py-1 rounded-md bg-[#FAF6F0] dark:bg-[#021C49] border border-[#021C49]/10 dark:border-[#D4B98C]/20 text-[10px] sm:text-[11px] font-mono text-[#021C49]/60 dark:text-[#FAF6F0]/60 max-w-[150px] xs:max-w-[200px] sm:max-w-xs md:max-w-md truncate">
                            {txt("site.title")} / {txt("projects.title")} / {getProjectSlug(project.slug, i18n.language)}
                          </div>
                          <div className="w-8 sm:w-10 shrink-0" aria-hidden="true" />
                        </div>

                        <div className="relative w-full aspect-video bg-[#031334]">
                          <BlurImage
                            src={project.image}
                            alt={projectTitle}
                            fill
                            priority
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 800px"
                            className="object-cover object-top"
                          />
                        </div>
                      </motion.div>

                      {/* AI Image Disclosure / Caption */}
                      {projectImageNote && (
                        <p className={`mt-2.5 sm:mt-3 text-center text-xs text-[#021C49]/60 dark:text-[#FAF6F0]/60 flex items-center justify-center gap-1.5 ${i18n.language === "ta" ? "tamil-text" : ""}`}>
                          <Sparkles size={13} className="text-[#B99A68] dark:text-[#D4B98C] shrink-0" aria-hidden="true" />
                          <span>{projectImageNote}</span>
                        </p>
                      )}
                    </div>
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

                  {caseStudySections.map(({ id, title, body, workflow, figure }) => (
                    <section key={id} aria-labelledby={`case-${id}`} className="mb-8 border-t border-[#021C49]/10 pt-5 dark:border-[#D4B98C]/20 sm:mb-10 sm:pt-6">
                      <h2 id={`case-${id}`} className="mb-3 text-xl font-bold text-[#021C49] dark:text-[#FAF6F0] sm:text-2xl">
                        {title[i18n.language] || title.en}
                      </h2>
                      <p className="text-base leading-relaxed text-[#021C49]/80 dark:text-[#FAF6F0]/80 sm:text-lg">
                        {body[i18n.language] || body.en}
                      </p>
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
                                {label[i18n.language] || label.en}
                              </span>
                              <span className="block text-sm leading-relaxed text-[#021C49]/80 dark:text-[#FAF6F0]/80">
                                {summary[i18n.language] || summary.en}
                              </span>
                              {index < workflow.length - 1 && (
                                <ArrowRight aria-hidden="true" size={14} className="absolute right-2 top-4 rotate-90 text-[#021C49]/55 dark:text-[#D4B98C] md:rotate-0" />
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
                          {copied ? <Check size={15} className="text-emerald-500" /> : <LinkIcon size={15} className="text-[#B99A68] dark:text-[#D4B98C]" />}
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
                        href={i18n.language === "ta" ? "/தொடர்பு" : "/contact"}
                        className="group w-full sm:w-auto sm:flex-1 inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5
                                   rounded-xl bg-[#021C49]/10 text-[#021C49] dark:bg-[#D4B98C]/15 dark:text-[#D4B98C]
                                   border border-[#021C49]/20 dark:border-[#D4B98C]/30 hover:bg-[#021C49] hover:text-[#F3E8DC]
                                   dark:hover:bg-[#D4B98C] dark:hover:text-[#021C49] font-semibold text-sm sm:text-base
                                   transition-all duration-300 text-center"
                      >
                        <Mail size={16} />
                        <span>{txt("projects.detail.ui.inquire")}</span>
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </Link>
                    ) : null}
                  </div>
                </motion.div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1 min-w-0">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="lg:sticky lg:top-28 rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-7 border shadow-xl bg-[#FAF6F0] dark:bg-[#021C49] border-[#021C49]/10 dark:border-[#D4B98C]/20"
                >
                  <h3 className="text-base sm:text-lg font-bold mb-4 sm:mb-5 flex items-center gap-2 border-b pb-3.5 sm:pb-4 text-[#021C49] dark:text-[#FAF6F0] border-[#021C49]/10 dark:border-[#D4B98C]/15">
                    <span>{txt("projects.detail.ui.details.title")}</span>
                  </h3>

                  {/* Responsive grid for sidebar contents on tablet */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-5">
                    {/* Status */}
                    {rawStatus && <div>
                      <h4 className="text-[11px] sm:text-xs uppercase tracking-wider font-semibold mb-1 sm:mb-1.5 text-[#B99A68] dark:text-[#D4B98C]">
                        {txt("projects.detail.ui.details.status")}
                      </h4>
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${statusData.color}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${statusData.dot}`} />
                        <span>{translatedStatus}</span>
                      </span>
                    </div>}

                    {/* Category */}
                    <div>
                      <h4 className="text-[11px] sm:text-xs uppercase tracking-wider font-semibold mb-1 text-[#B99A68] dark:text-[#D4B98C]">
                        {txt("projects.detail.ui.details.category")}
                      </h4>
                      <p className="font-semibold text-sm sm:text-base text-[#021C49] dark:text-[#FAF6F0]">
                        {projectCategory}
                      </p>
                    </div>

                    {/* Date */}
                    {project.date && <div>
                      <h4 className="text-[11px] sm:text-xs uppercase tracking-wider font-semibold mb-1 text-[#B99A68] dark:text-[#D4B98C]">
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
                        href={i18n.language === "ta" ? "/தொடர்பு" : "/contact"}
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
                href={i18n.language === "ta" ? `/திட்டங்கள்/${getProjectSlug(prevProject.slug, "ta")}` : `/projects/${prevProject.slug}`}
                className="group flex items-center gap-3 sm:gap-4 p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 bg-[#FAF6F0] dark:bg-[#021C49] border-[#021C49]/10 dark:border-[#D4B98C]/20 hover:border-[#D4B98C]/40 min-w-0"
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
                  <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider mb-0.5 text-[#B99A68] dark:text-[#D4B98C]">
                    {txt("projects.detail.previous")}
                  </p>
                  <h3 className="font-bold text-xs sm:text-sm md:text-base truncate text-[#021C49] dark:text-[#FAF6F0] group-hover:text-[#B99A68] dark:group-hover:text-[#D4B98C] transition-colors">
                    {typeof prevProject.title === 'object'
                      ? prevProject.title[i18n.language] || prevProject.title.en || prevProject.title
                      : prevProject.title}
                  </h3>
                </div>
              </Link>
            ) : <div className="hidden sm:block"></div>}

            {nextProject ? (
              <Link
                href={i18n.language === "ta" ? `/திட்டங்கள்/${getProjectSlug(nextProject.slug, "ta")}` : `/projects/${nextProject.slug}`}
                className="group flex items-center justify-end gap-3 sm:gap-4 p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 text-right bg-[#FAF6F0] dark:bg-[#021C49] border-[#021C49]/10 dark:border-[#D4B98C]/20 hover:border-[#D4B98C]/40 min-w-0"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider mb-0.5 text-[#B99A68] dark:text-[#D4B98C]">
                    {txt("projects.detail.next")}
                  </p>
                  <h3 className="font-bold text-xs sm:text-sm md:text-base truncate text-[#021C49] dark:text-[#FAF6F0] group-hover:text-[#B99A68] dark:group-hover:text-[#D4B98C] transition-colors">
                    {typeof nextProject.title === 'object'
                      ? nextProject.title[i18n.language] || nextProject.title.en || nextProject.title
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
