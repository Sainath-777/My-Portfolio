"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import useT from "../i18n/useT";

export default function ErrorBoundary({ error, reset }) {
  const { i18n } = useTranslation();
  const txt = useT();
  const isTamil = i18n?.language === "ta";

  useEffect(() => {
    // Log unexpected runtime error to console
    console.error("Runtime error caught by App Router boundary:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F3E8DC] dark:bg-[#031334] text-[#021C49] dark:text-[#FAF6F0] transition-colors duration-300 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#D4B98C]/15 dark:bg-[#D4B98C]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-[#021C49]/10 dark:bg-[#021C49]/40 rounded-full blur-[100px] pointer-events-none" />

      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-24 sm:py-32 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-lg w-full text-center space-y-6 sm:space-y-8 p-8 sm:p-10 rounded-3xl bg-white/85 dark:bg-[#021C49]/80 border border-[#021C49]/10 dark:border-[#D4B98C]/25 backdrop-blur-xl shadow-2xl"
        >
          {/* Warning Icon Badge */}
          <div className="mx-auto w-16 h-16 rounded-2xl bg-[#D4B98C]/20 text-[#021C49] dark:text-[#D4B98C] border border-[#D4B98C]/35 flex items-center justify-center shadow-xs">
            <AlertTriangle size={32} />
          </div>

          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#021C49]/5 dark:bg-[#FAF6F0]/5 text-[#021C49]/80 dark:text-[#D4B98C] border border-[#021C49]/10 dark:border-[#D4B98C]/20">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span>{txt("errorPage.badge")}</span>
          </div>

          {/* Title & Description */}
          <div className="space-y-3">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#021C49] dark:text-[#FAF6F0]">
              {txt("errorPage.title")}
            </h1>
            <p className="text-[#021C49]/75 dark:text-[#FAF6F0]/75 text-sm sm:text-base max-w-sm mx-auto leading-relaxed">
              {txt("errorPage.description")}
            </p>

            {error?.digest && (
              <p className="text-[11px] text-[#021C49]/75 dark:text-[#FAF6F0]/75 pt-1">
                <span className="font-semibold">{txt("errorPage.digestLabel")}:</span>{" "}
                <span className="font-mono">{error.digest}</span>
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => reset()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#021C49] hover:bg-[#031334] text-[#F3E8DC] dark:bg-[#D4B98C] dark:hover:bg-[#B99A68] dark:text-[#021C49] font-semibold text-sm shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <RotateCcw size={16} />
              <span>{txt("errorPage.retryBtn")}</span>
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/90 dark:bg-[#021C49] border border-[#021C49]/10 dark:border-[#D4B98C]/20 hover:border-[#D4B98C] text-[#021C49] dark:text-[#FAF6F0] font-semibold text-sm shadow-xs transition-all active:scale-95"
            >
              <Home size={16} />
              <span>{txt("errorPage.homeBtn")}</span>
            </Link>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
