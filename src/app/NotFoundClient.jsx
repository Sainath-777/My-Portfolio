"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Home, FolderKanban, Briefcase, Mail, ArrowRight, Compass } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import useT from "../i18n/useT";
import NotFoundIllustration from "../icons/NotFoundIllustration";

export default function NotFoundClient() {
  const { i18n } = useTranslation();
  const txt = useT();
  const isTamil = i18n?.language === "ta";

  // Quick portal navigation items localized based on active language
  const quickLinks = [
    {
      title: txt("notFound.homeBtn"),
      desc: txt("notFound.homeDesc"),
      href: "/",
      icon: Home,
    },
    {
      title: txt("notFound.projectsBtn"),
      desc: txt("notFound.projectsDesc"),
      href: isTamil ? "/திட்டங்கள்" : "/projects",
      icon: FolderKanban,
    },
    {
      title: txt("notFound.servicesBtn"),
      desc: txt("notFound.servicesDesc"),
      href: isTamil ? "/சேவைகள்" : "/services",
      icon: Briefcase,
    },
    {
      title: txt("notFound.contactBtn"),
      desc: txt("notFound.contactDesc"),
      href: isTamil ? "/தொடர்பு" : "/contact",
      icon: Mail,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F3E8DC] dark:bg-[#031334] text-[#021C49] dark:text-[#FAF6F0] transition-colors duration-300 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#D4B98C]/15 dark:bg-[#D4B98C]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-[#021C49]/10 dark:bg-[#021C49]/40 rounded-full blur-[100px] pointer-events-none" />

      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-24 sm:py-32 relative z-10">
        <div className="max-w-2xl w-full text-center space-y-6 sm:space-y-7">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-white/80 dark:bg-[#021C49]/70 text-[#021C49] dark:text-[#D4B98C] border border-[#021C49]/15 dark:border-[#D4B98C]/30 shadow-xs backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-[#B99A68] dark:bg-[#D4B98C] animate-pulse" />
            <span>{txt("notFound.badge")}</span>
          </motion.div>

          {/* Themed unDraw Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex justify-center -my-1 sm:my-0"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              {/* Subtle ambient lighting behind illustration */}
              <div className="absolute inset-0 bg-[#D4B98C]/20 dark:bg-[#D4B98C]/15 rounded-full blur-2xl -z-10 transform scale-75" />
              <NotFoundIllustration className="w-44 sm:w-52 md:w-60 h-auto drop-shadow-sm select-none" />
            </motion.div>
          </motion.div>

          {/* Large Gradient 404 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-3"
          >
            <h1 className="text-7xl sm:text-9xl font-black tracking-tight bg-gradient-to-b from-[#021C49] via-[#021C49]/90 to-[#B99A68] dark:from-[#FAF6F0] dark:via-[#FAF6F0]/90 dark:to-[#D4B98C] bg-clip-text text-transparent select-none drop-shadow-xs">
              404
            </h1>

            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#021C49] dark:text-[#FAF6F0]">
              {txt("notFound.title")}
            </h2>

            <p className="text-[#021C49]/75 dark:text-[#FAF6F0]/75 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
              {txt("notFound.description")}
            </p>
          </motion.div>

          {/* Quick Portals Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="pt-4"
          >
            <div className="text-xs uppercase tracking-wider text-[#021C49]/60 dark:text-[#D4B98C] font-semibold mb-3">
              {txt("notFound.quickNavTitle")}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              {quickLinks.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <Link
                    key={idx}
                    href={item.href}
                    className="group p-4 rounded-2xl bg-white/80 dark:bg-[#021C49]/70 border border-[#021C49]/10 dark:border-[#D4B98C]/20 hover:border-[#D4B98C] dark:hover:border-[#D4B98C] shadow-xs hover:shadow-md transition-all duration-200 backdrop-blur-md flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-[#021C49]/5 dark:bg-[#D4B98C]/15 text-[#021C49] dark:text-[#D4B98C] group-hover:bg-[#021C49] group-hover:text-[#F3E8DC] dark:group-hover:bg-[#D4B98C] dark:group-hover:text-[#021C49] flex items-center justify-center flex-shrink-0 transition-colors">
                        <IconComponent size={18} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#021C49] dark:text-[#FAF6F0] group-hover:text-[#B99A68] dark:group-hover:text-[#D4B98C] transition-colors truncate">
                          {item.title}
                        </div>
                        <div className="text-[11px] text-[#021C49]/60 dark:text-[#FAF6F0]/60 truncate">
                          {item.desc}
                        </div>
                      </div>
                    </div>
                    <ArrowRight
                      size={15}
                      className="text-[#021C49]/40 dark:text-[#FAF6F0]/40 group-hover:text-[#021C49] dark:group-hover:text-[#D4B98C] group-hover:translate-x-1 transition-all flex-shrink-0 ml-2"
                    />
                  </Link>
                );
              })}
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
