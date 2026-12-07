"use client";

import { useState, useEffect, useMemo } from "react";
import content from "../../i18n/content.json";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import {
  Search,
  Grid,
  List,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
  RotateCcw
} from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ProjectCard from "../../components/ProjectCard";
import NoProjectsIllustration from "../../icons/NoProjectsIllustration";

const projects = content.projects.projectList;
const ITEMS_PER_PAGE = 9;

function projectCategory(project) {
  return typeof project.category === "string" ? project.category : project.category?.en || "";
}

const categoryCounts = new Map();
for (const project of projects) {
  const category = projectCategory(project);
  if (category) categoryCounts.set(category, (categoryCounts.get(category) || 0) + 1);
}

export default function ProjectsPage() {
  const { t, i18n } = useTranslation();

  // Force scroll to top on page load
  useEffect(() => {
    const forceScrollToTop = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    forceScrollToTop();
    const timeout1 = setTimeout(forceScrollToTop, 0);
    const timeout2 = setTimeout(forceScrollToTop, 50);
    const timeout3 = setTimeout(forceScrollToTop, 100);

    return () => {
      clearTimeout(timeout1);
      clearTimeout(timeout2);
      clearTimeout(timeout3);
    };
  }, []);

  // Dynamic document title
  useEffect(() => {
    if (typeof document !== "undefined") {
      const pageTitle = txt("projects.title");
      const siteTitle = txt("site.title");
      document.title = `${pageTitle} | ${siteTitle}`;
    }
  }, [i18n.language]);

  // --- ROBUST TRANSLATION HANDLER ---
  const txt = (key) => {
    const val = t(key, { returnObjects: true });
    if (!val) return "";

    if (typeof val === 'object' && val !== null) {
      return val[i18n.language] || val.en || Object.values(val)[0];
    }

    return typeof val === 'string' && val !== key ? val : "";
  };

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState("grid");
  const [page, setPage] = useState(1);

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();
    return projects
      .filter(project => {
        const group = projectCategory(project);
        if (category !== "All" && group !== category) return false;
        const fields = [project.title, project.description, project.shortDesc, group, project.categoryContext];
        return fields.some(field => (field?.en || field || "").toLowerCase().includes(query));
      })
      .sort((a, b) => {
        switch (sortBy) {
          case "newest":
            return new Date(b.date || 0) - new Date(a.date || 0);
          case "oldest":
            return new Date(a.date || 0) - new Date(b.date || 0);
          case "featured":
            return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
          case "name-asc":
            const titleA = typeof a.title === 'object' ? a.title[i18n.language] || a.title.en : a.title;
            const titleB = typeof b.title === 'object' ? b.title[i18n.language] || b.title.en : b.title;
            return titleA.localeCompare(titleB);
          case "name-desc":
            const titleA2 = typeof a.title === 'object' ? a.title[i18n.language] || a.title.en : a.title;
            const titleB2 = typeof b.title === 'object' ? b.title[i18n.language] || b.title.en : b.title;
            return titleB2.localeCompare(titleA2);
          default:
            return 0;
        }
      });
  }, [search, category, sortBy, i18n.language]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / ITEMS_PER_PAGE));

  useEffect(() => {
    if (page > totalPages) setPage(1);
  }, [page, totalPages]);

  const start = (page - 1) * ITEMS_PER_PAGE;
  const end = start + ITEMS_PER_PAGE;
  const visibleProjects = filteredProjects.slice(start, end);

  // Auto Scroll Function for Pagination
  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categories = [["All", projects.length], ...categoryCounts];
  const sortOptions = [
    { key: "newest", label: txt("projects.ui.sort.newest") },
    { key: "oldest", label: txt("projects.ui.sort.oldest") },
    { key: "featured", label: txt("projects.ui.sort.featured") },
    { key: "name-asc", label: txt("projects.ui.sort.nameAsc") },
    { key: "name-desc", label: txt("projects.ui.sort.nameDesc") },
  ];

  return (
    <>
      <div style={{ position: 'absolute', top: 0, left: 0, width: 1, height: 1 }} />

      <Navbar />

      <main id="main-content" tabIndex={-1} className="min-h-screen bg-warm-ivory text-royal-navy dark:bg-deep-navy dark:text-soft-ivory">
        <section className="px-4 sm:px-6 max-w-7xl mx-auto py-12 md:py-20">
          <div className="mt-12 mb-7 text-center sm:mb-9">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
            >
              <span className="text-[#021C49] dark:text-[#FAF6F0]">
                {txt("projects.title")}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-[#021C49]/70 dark:text-[#FAF6F0]/70 max-w-2xl mx-auto text-base sm:text-lg"
            >
              {txt("projects.subtitle")}
            </motion.p>
          </div>

          {/* Search Bar with Instant Clear Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.15 }}
            className="relative mb-5"
          >
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#B99A68] dark:text-[#D4B98C]" size={18} />
              <input
                type="search"
                aria-label={txt("projects.search")}
                placeholder={txt("projects.search")}
                value={search}
                onChange={e => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-full pl-11 pr-10 py-3.5 rounded-2xl border border-[#021C49]/15 dark:border-[#D4B98C]/25 bg-white dark:bg-[#021C49] text-[#021C49] dark:text-[#FAF6F0] placeholder:text-[#021C49]/40 dark:placeholder:text-[#FAF6F0]/40 text-sm focus:border-[#D4B98C] focus:ring-4 focus:ring-[#D4B98C]/20 outline-none transition-all shadow-xs [&::-webkit-search-cancel-button]:hidden"
              />
              {search && (
                <button
                  onClick={() => {
                    setSearch("");
                    setPage(1);
                  }}
                  className="absolute right-3.5 top-1/2 transform -translate-y-1/2 p-1.5 rounded-full text-[#021C49]/60 hover:text-[#021C49] dark:text-[#FAF6F0]/60 dark:hover:text-[#FAF6F0] hover:bg-[#021C49]/10 dark:hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label={txt("projects.ui.search.clear")}
                >
                  <X size={15} />
                </button>
              )}
            </div>
          </motion.div>

          {/* Controls Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.2 }}
            className="mb-4 flex flex-col justify-between gap-3 lg:flex-row lg:items-center"
          >
            <div role="group" aria-label={txt("projects.ui.filterBy")} className="flex w-fit max-w-full flex-wrap gap-1 rounded-2xl border border-royal-navy/10 bg-soft-ivory p-1.5 dark:border-champagne-gold/25 dark:bg-royal-navy">
              {categories.map(([key, count]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={category === key}
                  onClick={() => {
                    setCategory(key);
                    setPage(1);
                  }}
                  className="group inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl px-3 text-sm font-semibold text-royal-navy hover:bg-royal-navy/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-navy motion-safe:transition-colors aria-pressed:bg-royal-navy aria-pressed:text-soft-ivory dark:text-soft-ivory dark:hover:bg-white/10 dark:focus-visible:outline-champagne-gold dark:aria-pressed:bg-champagne-gold dark:aria-pressed:text-deep-navy"
                >
                  <span>{key === "All" ? txt("projects.filters.all") : key}</span>
                  <span className="rounded-full bg-royal-navy/10 px-1.5 py-0.5 font-mono text-xs leading-none group-aria-pressed:bg-white/15 dark:bg-white/10 dark:group-aria-pressed:bg-deep-navy/10">{count}</span>
                </button>
              ))}
            </div>

            {/* View & Sort Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <select
                  aria-label="Sort projects"
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setPage(1);
                  }}
                  className="min-h-11 cursor-pointer appearance-none rounded-xl border border-royal-navy/15 bg-white py-2 pl-3.5 pr-9 text-xs font-medium shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-navy dark:border-champagne-gold/25 dark:bg-royal-navy dark:focus-visible:outline-champagne-gold sm:text-sm"
                >
                  {sortOptions.map(({ key, label }) => (
                    <option key={key} value={key} className="bg-white dark:bg-[#021C49] text-[#021C49] dark:text-[#FAF6F0]">{label}</option>
                  ))}
                </select>
                <ChevronRight className="absolute right-3 top-1/2 transform -translate-y-1/2 rotate-90 text-[#B99A68] dark:text-[#D4B98C] pointer-events-none" size={14} />
              </div>

              <div className="flex items-center gap-1 p-1 rounded-xl bg-[#FAF6F0] dark:bg-[#021C49] border border-[#021C49]/10 dark:border-[#D4B98C]/20">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`grid size-11 cursor-pointer place-items-center rounded-lg focus-visible:outline-2 motion-safe:transition-colors ${viewMode === "grid"
                    ? "bg-white dark:bg-[#031334] text-[#021C49] dark:text-[#D4B98C] shadow-xs"
                    : "text-[#021C49]/75 hover:text-[#021C49] dark:text-[#FAF6F0]/80 dark:hover:text-[#FAF6F0]"
                    }`}
                  aria-label={txt("projects.ui.view.grid")}
                  aria-pressed={viewMode === "grid"}
                >
                  <Grid size={16} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`grid size-11 cursor-pointer place-items-center rounded-lg focus-visible:outline-2 motion-safe:transition-colors ${viewMode === "list"
                    ? "bg-white dark:bg-[#031334] text-[#021C49] dark:text-[#D4B98C] shadow-xs"
                    : "text-[#021C49]/75 hover:text-[#021C49] dark:text-[#FAF6F0]/80 dark:hover:text-[#FAF6F0]"
                    }`}
                  aria-label={txt("projects.ui.view.list")}
                  aria-pressed={viewMode === "list"}
                >
                  <List size={16} />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Results Count & Active Filter Reset */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.2 }}
            className="mb-5 flex items-center justify-between gap-4"
          >
            <p role="status" className="text-xs sm:text-sm text-[#021C49]/70 dark:text-[#FAF6F0]/70">
              {txt("projects.ui.results.showing")} <span className="font-semibold text-[#021C49] dark:text-[#FAF6F0]">{visibleProjects.length}</span> {txt("projects.ui.results.of")} <span className="font-semibold text-[#021C49] dark:text-[#FAF6F0]">{filteredProjects.length}</span> {txt("projects.ui.results.projects")}
            </p>

            {(search || category !== "All") && (
              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                  setPage(1);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#021C49] dark:text-[#D4B98C] hover:underline cursor-pointer"
              >
                <RotateCcw size={12} />
                <span>{txt("projects.ui.resetFilters")}</span>
              </button>
            )}
          </motion.div>

              {/* Projects Grid/List */}
              <div className={viewMode === "grid" ? "grid gap-6 md:grid-cols-2 lg:grid-cols-3" : "space-y-6"}>
                {visibleProjects.map((project) => (
                  <ProjectCard key={project.slug} project={project} viewMode={viewMode} />
                ))}
              </div>

              {/* No Results (Search / Filter Mismatch with Merged Illustration) */}
              {visibleProjects.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="text-center py-12 sm:py-16 px-4 max-w-2xl mx-auto"
                >
                  {/* Floating merged unDraw illustration */}
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="flex justify-center mb-4 sm:mb-6"
                  >
                    <NoProjectsIllustration className="w-64 sm:w-80 md:w-96 h-auto drop-shadow-sm select-none" />
                  </motion.div>

                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#021C49] dark:text-[#FAF6F0] mb-2">
                    {txt("projects.ui.noResults.title")}
                  </h3>

                  <p className="text-sm sm:text-base text-[#021C49]/70 dark:text-[#FAF6F0]/70 max-w-md mx-auto leading-relaxed">
                    {search
                      ? txt("projects.ui.noResults.searchMismatch").replace("{search}", search)
                      : txt("projects.ui.noResults.desc")}
                  </p>

                  <button
                    onClick={() => {
                      setSearch("");
                      setCategory("All");
                      setPage(1);
                    }}
                    className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-[#021C49] hover:bg-[#031334] text-[#F3E8DC] dark:bg-[#D4B98C] dark:hover:bg-[#B99A68] dark:text-[#021C49] rounded-xl font-semibold text-sm shadow-sm hover:shadow-md active:scale-95 transition-all cursor-pointer"
                  >
                    <RotateCcw size={15} />
                    <span>{txt("projects.ui.noResults.reset")}</span>
                  </button>
                </motion.div>
              )}

              {/* Pagination with Smooth Auto Scroll */}
              {totalPages > 1 && visibleProjects.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-12 pt-8 border-t border-[#021C49]/10 dark:border-[#D4B98C]/15"
                >
                  <p className="text-sm text-[#021C49]/70 dark:text-[#FAF6F0]/70">
                    {txt("projects.ui.pagination.page")} <span className="font-semibold text-[#021C49] dark:text-[#FAF6F0]">{page}</span> {txt("projects.ui.pagination.of")}{" "}
                    <span className="font-semibold text-[#021C49] dark:text-[#FAF6F0]">{totalPages}</span>
                  </p>

                  <div className="flex items-center gap-2">
                    {/* Previous Button */}
                    <button
                      onClick={() => handlePageChange(Math.max(1, page - 1))}
                      disabled={page === 1}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[#021C49]/15 dark:border-[#D4B98C]/25 bg-[#FAF6F0] dark:bg-[#021C49] text-[#021C49] dark:text-[#FAF6F0] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-white dark:hover:bg-[#021C49]/80 transition-colors cursor-pointer"
                    >
                      <ChevronLeft size={16} />
                      {txt("projects.ui.pagination.previous")}
                    </button>

                    {/* Page Numbers */}
                    <div className="hidden sm:flex items-center gap-1">
                      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        let pageNum;
                        if (totalPages <= 5) {
                          pageNum = i + 1;
                        } else if (page <= 3) {
                          pageNum = i + 1;
                        } else if (page >= totalPages - 2) {
                          pageNum = totalPages - 4 + i;
                        } else {
                          pageNum = page - 2 + i;
                        }

                        if (pageNum < 1 || pageNum > totalPages) return null;

                        return (
                          <button
                            key={pageNum}
                            onClick={() => handlePageChange(pageNum)}
                            className={`w-10 h-10 rounded-xl font-medium transition-all cursor-pointer ${page === pageNum
                              ? "bg-[#021C49] text-[#F3E8DC] dark:bg-[#D4B98C] dark:text-[#021C49] shadow-sm"
                              : "text-[#021C49] dark:text-[#FAF6F0] hover:bg-[#021C49]/10 dark:hover:bg-white/10"
                              }`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}

                      {totalPages > 5 && page <= totalPages - 3 && (
                        <>
                          <span className="px-2 text-[#021C49]/40 dark:text-[#FAF6F0]/40">...</span>
                          <button
                            onClick={() => handlePageChange(totalPages)}
                            className="w-10 h-10 rounded-xl text-[#021C49] dark:text-[#FAF6F0] hover:bg-[#021C49]/10 dark:hover:bg-white/10 cursor-pointer"
                          >
                            {totalPages}
                          </button>
                        </>
                      )}
                    </div>

                    {/* Next Button */}
                    <button
                      onClick={() => handlePageChange(Math.min(totalPages, page + 1))}
                      disabled={page === totalPages}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[#021C49]/15 dark:border-[#D4B98C]/25 bg-[#FAF6F0] dark:bg-[#021C49] text-[#021C49] dark:text-[#FAF6F0] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-white dark:hover:bg-[#021C49]/80 transition-colors cursor-pointer"
                    >
                      {txt("projects.ui.pagination.next")}
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </motion.div>
              )}
        </section>

        {/* CTA Section */}
        {visibleProjects.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="px-4 sm:px-6 max-w-4xl mx-auto py-16 text-center"
          >
            <div className="bg-[#FAF6F0] dark:bg-[#021C49] rounded-3xl p-8 md:p-12 border border-[#021C49]/10 dark:border-[#D4B98C]/20 shadow-xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-[#021C49] dark:text-[#FAF6F0]">
                {txt("projects.ui.cta.title")}
              </h2>
              <p className="text-[#021C49]/70 dark:text-[#FAF6F0]/70 mb-8 max-w-2xl mx-auto">
                {txt("projects.ui.cta.desc")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href={i18n.language === "ta" ? "/தொடர்பு" : "/contact"}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#021C49] hover:bg-[#031334] text-[#F3E8DC] dark:bg-[#D4B98C] dark:hover:bg-[#B99A68] dark:text-[#021C49] font-semibold rounded-full shadow-sm hover:scale-[1.02] transition-all"
                >
                  {txt("projects.ui.cta.start")}
                  <ExternalLink size={16} />
                </Link>
                <Link
                  href={i18n.language === "ta" ? "/தொடர்பு" : "/contact"}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border-2 border-[#021C49]/30 dark:border-[#D4B98C]/40 text-[#021C49] dark:text-[#FAF6F0] font-semibold rounded-full hover:bg-[#021C49]/5 dark:hover:bg-white/5 transition-colors"
                >
                  {txt("projects.ui.cta.contact")}
                </Link>
              </div>
            </div>
          </motion.section>
        )}
      </main>

      <Footer />
    </>
  );
}
