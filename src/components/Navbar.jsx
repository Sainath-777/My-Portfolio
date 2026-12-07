"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import useT from "../i18n/useT";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import {
  Home,
  User,
  GraduationCap,
  Code2,
  FolderKanban,
  Briefcase,
  Trophy,
  Mail,
  ChevronDown,
  ArrowRight,
  Menu,
  X,
  Sun,
  Moon
} from "lucide-react";

export default function Navbar({ dark: propDark, setDark: propSetDark }) {
  const txt = useT();
  const pathname = usePathname();
  const themeContext = useTheme();
  const dark = propDark !== undefined ? propDark : themeContext?.dark;
  const setDark = propSetDark || themeContext?.setDark;

  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("/");

  const mobileMenuRef = useRef(null);
  const moreDropdownRef = useRef(null);
  const moreTimeoutRef = useRef(null);

  // Scroll detection for backdrop styling
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on click outside or Escape
  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target)) {
        const toggleBtn = e.target.closest('[data-menu-toggle]');
        if (!toggleBtn) {
          setOpen(false);
        }
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  // Close More dropdown on click outside or Escape
  useEffect(() => {
    if (!moreOpen) return;

    const handleClickOutside = (e) => {
      if (moreDropdownRef.current && !moreDropdownRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMoreOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [moreOpen]);

  // Close menus on route change
  useEffect(() => {
    setOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  // ScrollSpy for all 8 index page section IDs
  useEffect(() => {
    if (pathname !== "/") return;

    const sections = [
      { id: "contact", path: "/#contact" },
      { id: "education", path: "/#education" },
      { id: "experience", path: "/#experience" },
      { id: "skills", path: "/#skills" },
      { id: "projects", path: "/#projects" },
      { id: "about", path: "/#about" }
    ];

    const handleScrollSpy = () => {
      const scrollY = window.scrollY;

      if (scrollY < 180) {
        setActiveSection("/");
        return;
      }

      // Check if near bottom of page
      const isBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;
      if (isBottom) {
        setActiveSection("/#contact");
        return;
      }

      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveSection(sec.path);
            return;
          }
        }
      }

      setActiveSection("/");
    };

    handleScrollSpy();
    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, [pathname]);

  // Smooth scroll handler for anchor landing
  useEffect(() => {
    if (pathname === "/" && typeof window !== "undefined" && window.location.hash) {
      const id = window.location.hash.slice(1);
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          const yOffset = -70;
          const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [pathname]);

  // 1. All Section IDs of the Index page
  const sectionNavItems = [
    { to: "/", label: txt("nav.home"), icon: Home },
    { to: "/#about", label: txt("nav.about"), icon: User },
    { to: "/#projects", label: txt("nav.projects"), icon: FolderKanban },
    { to: "/#skills", label: txt("nav.skills"), icon: Code2 },
    { to: "/#experience", label: txt("nav.experience"), icon: Briefcase },
    { to: "/#education", label: txt("nav.education"), icon: GraduationCap },
    { to: "/contact", label: txt("nav.contact"), icon: Mail }
  ];

  // 2. Dedicated Standalone Page Links for "More" Submenu
  const pageNavItems = [
    {
      to: "/projects",
      canonical: "/projects",
      label: txt("nav.projects"),
      desc: txt("nav.projectsDesc"),
      icon: FolderKanban
    }
  ];

  let currentPath = pathname;
  try {
    currentPath = decodeURIComponent(currentPath);
  } catch { }

  const isItemActive = (to) => {
    if (pathname === "/") {
      return activeSection === to;
    }
    if (to === "/") return pathname === "/";
    if (to.startsWith("/#")) return false;
    return (
      pathname === to ||
      pathname.startsWith(to + "/") ||
      currentPath === to ||
      currentPath.startsWith(to + "/")
    );
  };

  const isMoreActive =
    currentPath === "/projects" ||
    currentPath.startsWith("/projects/") ||
    currentPath.startsWith("/திட்டங்கள்/") ||
    currentPath === "/services" ||
    currentPath.startsWith("/services/") ||
    currentPath.startsWith("/சேவைகள்/");

  const handleNavClick = (e, to) => {
    setOpen(false);
    setMoreOpen(false);

    if (pathname === "/") {
      if (to === "/") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        setActiveSection("/");
        if (window.location.hash) {
          window.history.pushState(null, "", "/");
        }
      } else if (to.startsWith("/#")) {
        e.preventDefault();
        const id = to.slice(2);
        const el = document.getElementById(id);
        if (el) {
          const yOffset = -70;
          const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: "smooth" });
          setActiveSection(to);
          window.history.pushState(null, "", "#" + id);
        }
      }
    }
  };

  const springConfig = { type: "spring", stiffness: 350, damping: 28 };

  return (
    <>
      {/* Floating Organic Navbar */}
      <header
        className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 lg:px-8 pt-3 sm:pt-4 pointer-events-none"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* Logo Pill */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "/")}
            data-magnetic
            className={`pointer-events-auto flex items-center gap-2.5 px-3.5 py-2 rounded-full transition-all duration-300 ${scrolled
              ? "bg-white/90 dark:bg-[#021C49]/90 backdrop-blur-xl border border-[#021C49]/10 dark:border-[#D4B98C]/20 shadow-sm"
              : "bg-white/70 dark:bg-[#021C49]/70 backdrop-blur-md border border-[#021C49]/10 dark:border-[#D4B98C]/15"
              }`}
          >
            <div
              suppressHydrationWarning
              className="w-6 h-6 rounded-full bg-[#021C49] dark:bg-[#D4B98C] text-[#FAF6F0] dark:text-[#031334] flex items-center justify-center text-xs font-bold font-mono shadow-sm"
            >
              {txt("site.shortTitle")}
            </div>
            <span
              suppressHydrationWarning
              className="font-semibold text-xs sm:text-sm tracking-tight text-[#021C49] dark:text-[#FAF6F0]"
            >
              {txt("site.title")}
            </span>
          </Link>

          {/* Center Navigation Pill (Desktop: All Section IDs + More Submenu) */}
          <nav
            className={`pointer-events-auto hidden lg:flex items-center gap-0.5 xl:gap-1 p-1.5 rounded-full transition-all duration-300 ${scrolled
              ? "bg-white/85 dark:bg-[#021C49]/85 backdrop-blur-xl border border-[#021C49]/10 dark:border-[#D4B98C]/20 shadow-sm"
              : "bg-white/65 dark:bg-[#021C49]/65 backdrop-blur-md border border-[#021C49]/10 dark:border-[#D4B98C]/15"
              }`}
          >
            {/* All Section IDs */}
            {sectionNavItems.map(({ to, label }) => {
              const active = isItemActive(to);
              return (
                <Link
                  key={to}
                  href={to}
                  onClick={(e) => handleNavClick(e, to)}
                  data-magnetic
                  aria-current={to === "/contact" && active ? "page" : undefined}
                  aria-label={to.startsWith("/#") ? `${label} ${"section"}` : label}
                  className={`relative px-2.5 xl:px-3 py-1.5 rounded-full text-[11px] xl:text-xs font-medium transition-colors ${active
                    ? "text-[#021C49] dark:text-[#031334] font-semibold"
                    : "text-[#021C49]/75 dark:text-[#FAF6F0]/80 hover:text-[#021C49] dark:hover:text-[#D4B98C]"
                    }`}
                >
                  {active && (
                    <motion.div
                      layoutId="navActivePill"
                      className="absolute inset-0 bg-[#F3E8DC] dark:bg-[#D4B98C] rounded-full border border-[#D4B98C]/50 dark:border-[#D4B98C] shadow-xs"
                      transition={springConfig}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </Link>
              );
            })}

            {/* "More" Submenu Dropdown for Standalone Projects page */}
            <div
              ref={moreDropdownRef}
              className="relative"
              onMouseEnter={() => {
                if (moreTimeoutRef.current) clearTimeout(moreTimeoutRef.current);
                setMoreOpen(true);
              }}
              onMouseLeave={() => {
                moreTimeoutRef.current = setTimeout(() => setMoreOpen(false), 200);
              }}
            >
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setMoreOpen((prev) => !prev);
                }}
                data-magnetic
                className={`relative inline-flex items-center gap-1 px-2.5 xl:px-3 py-1.5 rounded-full text-[11px] xl:text-xs font-medium transition-colors cursor-pointer ${isMoreActive
                  ? "text-[#021C49] dark:text-[#031334] font-semibold"
                  : "text-[#021C49]/70 dark:text-[#FAF6F0]/75 hover:text-[#021C49] dark:hover:text-[#D4B98C]"
                  }`}
              >
                {isMoreActive && (
                  <motion.div
                    layoutId="navActivePill"
                    className="absolute inset-0 bg-[#F3E8DC] dark:bg-[#D4B98C] rounded-full border border-[#D4B98C]/50 dark:border-[#D4B98C] shadow-xs"
                    transition={springConfig}
                  />
                )}
                <span className="relative z-10">{txt("nav.more")}</span>
                <ChevronDown
                  size={12}
                  className={`relative z-10 transition-transform duration-200 ${moreOpen ? "rotate-180" : ""
                    }`}
                />
              </button>

              {/* Submenu Dropdown Floating Card */}
              <AnimatePresence>
                {moreOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="absolute right-0 top-full mt-2 w-60 rounded-2xl bg-white/95 dark:bg-[#021C49]/95 backdrop-blur-2xl border border-[#021C49]/10 dark:border-[#D4B98C]/20 shadow-2xl p-2 z-50 overflow-hidden"
                  >
                    <div className="px-3 py-1.5 text-[10px] uppercase tracking-wider text-[#021C49]/50 dark:text-[#FAF6F0]/50 font-semibold border-b border-[#021C49]/10 dark:border-[#D4B98C]/15 mb-1">
                      {txt("nav.morePages")}
                    </div>
                    <div className="flex flex-col gap-1">
                      {pageNavItems.map(({ to, canonical, label, desc, icon: PageIcon }) => {
                        const isPageActive =
                          pathname === to ||
                          pathname.startsWith(to + "/") ||
                          currentPath === to ||
                          currentPath.startsWith(to + "/") ||
                          (canonical && (currentPath === canonical || currentPath.startsWith(canonical + "/")));
                        return (
                          <Link
                            key={to}
                            href={to}
                            onClick={() => setMoreOpen(false)}
                            aria-label={`${label} - ${desc}`}
                            className={`flex items-center gap-3 px-3 py-2 rounded-xl transition-all ${isPageActive
                              ? "bg-[#D4B98C]/20 text-[#021C49] dark:text-[#D4B98C] font-semibold"
                              : "text-[#021C49]/80 dark:text-[#FAF6F0]/80 hover:bg-[#FAF6F0] dark:hover:bg-[#031334]/80 hover:text-[#021C49] dark:hover:text-[#D4B98C]"
                              }`}
                          >
                            <div
                              className={`p-1.5 rounded-lg flex-shrink-0 ${isPageActive
                                ? "bg-[#021C49] dark:bg-[#D4B98C] text-white dark:text-[#031334]"
                                : "bg-[#FAF6F0] dark:bg-[#031334] text-[#021C49] dark:text-[#D4B98C]"
                                }`}
                            >
                              <PageIcon size={14} />
                            </div>
                            <div className="flex flex-col text-left min-w-0">
                              <span className="text-xs font-semibold truncate">{label}</span>
                              {desc && (
                                <span className="text-[10px] text-[#021C49]/70 dark:text-[#FAF6F0]/75 truncate">
                                  {desc}
                                </span>
                              )}
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Right Action Tools Pill */}
          <div
            className={`pointer-events-auto flex items-center gap-1 p-1 rounded-full transition-all duration-300 ${scrolled
              ? "bg-white/80 dark:bg-[#021C49]/80 backdrop-blur-xl border border-[#021C49]/10 dark:border-[#D4B98C]/20 shadow-sm"
              : "bg-white/60 dark:bg-[#021C49]/60 backdrop-blur-md border border-[#021C49]/10 dark:border-[#D4B98C]/15"
              }`}
          >
            {/* Dark / Light Mode Toggle */}
            <button
              onClick={() => typeof setDark === "function" && setDark(!dark)}
              data-magnetic
              className="p-2 rounded-full text-[#021C49] dark:text-[#FAF6F0] hover:bg-[#F3E8DC] dark:hover:bg-[#031334] transition-colors cursor-pointer"
              aria-label={txt("nav.ariaToggleTheme")}
            >
              <AnimatePresence mode="wait" initial={false}>
                {dark ? (
                  <motion.span
                    key="sun"
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 90 }}
                    transition={{ duration: 0.2 }}
                    className="block"
                  >
                    <Sun size={15} className="text-[#D4B98C]" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ scale: 0, rotate: 90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 90 }}
                    transition={{ duration: 0.2 }}
                    className="block"
                  >
                    <Moon size={15} className="text-[#021C49]" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setOpen(!open)}
              data-menu-toggle="true"
              className="lg:hidden p-2 rounded-full text-[#021C49] dark:text-[#FAF6F0] hover:bg-[#F3E8DC] dark:hover:bg-[#031334] transition-colors cursor-pointer"
              aria-label={txt("nav.ariaToggleMenu")}
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Menu Drawer Overlay */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop: Clicking outside closes drawer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 lg:hidden bg-black/25 dark:bg-black/50 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            {/* Drawer */}
            <motion.div
              ref={mobileMenuRef}
              initial={{ opacity: 0, y: -20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.97 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="fixed top-20 left-4 right-4 z-50 lg:hidden p-5 rounded-3xl bg-white/95 dark:bg-[#021C49]/95 backdrop-blur-2xl border border-[#021C49]/10 dark:border-[#D4B98C]/20 shadow-2xl max-h-[82vh] overflow-y-auto"
            >
              {/* Index Page Section IDs (2-Column Responsive Grid) */}
              <div className="px-2 py-1 text-[10px] uppercase tracking-wider text-[#021C49]/70 dark:text-[#FAF6F0]/75 font-semibold mb-2">
                {txt("nav.sections")}
              </div>
              <div className="grid grid-cols-2 gap-1.5 mb-4">
                {sectionNavItems.map(({ to, label, icon: IconComponent }) => {
                  const active = isItemActive(to);
                  return (
                    <Link
                      key={to}
                      href={to}
                      onClick={(e) => handleNavClick(e, to)}
                      aria-label={to.startsWith("/#") ? `${label} ${"section"}` : label}
                      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors ${active
                        ? "bg-[#D4B98C]/20 text-[#021C49] dark:text-[#D4B98C] font-semibold border border-[#D4B98C]/40"
                        : "text-[#021C49]/80 dark:text-[#FAF6F0]/80 hover:bg-[#FAF6F0] dark:hover:bg-[#031334] border border-transparent"
                        }`}
                    >
                      <IconComponent size={15} />
                      <span className="truncate">{label}</span>
                    </Link>
                  );
                })}
              </div>

              {/* Dedicated Standalone Pages Submenu in Mobile Drawer */}
              <div className="pt-3 border-t border-[#021C49]/10 dark:border-[#D4B98C]/15">
                <div className="px-2 py-1 text-[10px] uppercase tracking-wider text-[#021C49]/70 dark:text-[#FAF6F0]/75 font-semibold mb-2">
                  {txt("nav.morePages")}
                </div>
                <div className="space-y-1.5">
                  {pageNavItems.map(({ to, canonical, label, desc, icon: PageIcon }) => {
                    const isPageActive =
                      pathname === to ||
                      pathname.startsWith(to + "/") ||
                      currentPath === to ||
                      currentPath.startsWith(to + "/") ||
                      (canonical && (currentPath === canonical || currentPath.startsWith(canonical + "/")));
                    return (
                      <Link
                        key={to}
                        href={to}
                        onClick={() => setOpen(false)}
                        aria-label={`${label} - ${desc}`}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-medium transition-colors ${isPageActive
                          ? "bg-[#D4B98C]/20 text-[#021C49] dark:text-[#D4B98C] font-semibold border border-[#D4B98C]/40"
                          : "text-[#021C49]/80 dark:text-[#FAF6F0]/80 hover:bg-[#FAF6F0] dark:hover:bg-[#031334] border border-transparent"
                          }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-1.5 rounded-lg ${isPageActive
                              ? "bg-[#021C49] dark:bg-[#D4B98C] text-white dark:text-[#031334]"
                              : "bg-[#FAF6F0] dark:bg-[#031334] text-[#021C49] dark:text-[#D4B98C]"
                              }`}
                          >
                            <PageIcon size={16} />
                          </div>
                          <div className="flex flex-col text-left">
                            <span className="font-semibold">{label}</span>
                            {desc && (
                              <span className="text-[10px] text-[#021C49]/70 dark:text-[#FAF6F0]/75">
                                {desc}
                              </span>
                            )}
                          </div>
                        </div>
                        <ArrowRight size={14} className="opacity-40" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
