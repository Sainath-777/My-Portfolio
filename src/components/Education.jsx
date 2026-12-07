"use client";

import useT from "../i18n/useT";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import Image from "next/image";
import EducationImage from "../icons/Education";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";
import { useMemo, useCallback, useState } from "react";

export default function Education() {
  const txt = useT();
  const { t, i18n } = useTranslation();
  const [failedLogos, setFailedLogos] = useState(new Set());

  // Memoize items
  const items = useMemo(() => {
    const allItems = t("education.items", { returnObjects: true });
    return Array.isArray(allItems)
      ? allItems.filter((item) => item?.type === "education")
      : [];
  }, [t]);

  // Handle translations
  const getSafeText = useCallback(
    (obj, fallback = "") => {
      if (!obj) return fallback;
      if (typeof obj === "string") return obj;
      return obj[i18n.language] || obj.en || fallback;
    },
    [i18n.language]
  );

  // Check if score exists and is not empty
  const hasValidScore = useCallback(
    (score) => {
      if (!score) return false;
      const scoreText = score[i18n.language] || score.en;
      return scoreText && scoreText !== "N/A" && scoreText.trim() !== "";
    },
    [i18n.language]
  );

  // Handle image errors
  const handleImageError = useCallback((index) => {
    setFailedLogos((prev) => new Set([...prev, index]));
  }, []);

  const LogoPlaceholder = () => (
    <div className="w-full h-full rounded-xl bg-[#021C49]/10 dark:bg-[#FAF6F0]/10 flex items-center justify-center text-[#021C49] dark:text-[#D4B98C]">
      <GraduationCap size={24} />
    </div>
  );

  return (
    <section id="education" className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-20 md:pb-28 relative">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/70 dark:bg-[#021C49]/60 border border-[#021C49]/15 dark:border-[#D4B98C]/30 text-[#021C49] dark:text-[#D4B98C] text-xs font-semibold shadow-xs mb-4">
          <GraduationCap size={14} className="text-[#021C49] dark:text-[#D4B98C]" />
          <span>{txt("education.badge")}</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#021C49] dark:text-[#FAF6F0] mb-4">
          {txt("education.title")}
        </h2>

      </div>

      {/* Two-Column Sticky Split-Screen Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
        {/* LEFT COLUMN: STICKY ILLUSTRATION (5 Cols) */}
        <div className="lg:col-span-5 relative order-1 lg:order-1">
          <div className="lg:sticky lg:top-28 h-fit will-change-transform flex justify-center">
            {/* SVG Illustration Container */}
            <div className="relative w-full max-w-md p-4 sm:p-6 rounded-3xl bg-white/90 dark:bg-[#021C49] border border-[#021C49]/10 dark:border-[#D4B98C]/20 shadow-sm backdrop-blur-md">
              <div className="flex justify-center p-2">
                <EducationImage size={380} />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: SCROLLING EDUCATION STREAM (7 Cols) */}
        <div className="lg:col-span-7 order-2 lg:order-2 space-y-5">
          {items.map((item, index) => {
            const scoreText = getSafeText(item.score, "");
            const showScoreBadge = hasValidScore(item.score);
            const period = getSafeText(item.year);

            return (
              <motion.div
                key={`education-${index}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="rounded-3xl p-6 bg-white/90 dark:bg-[#021C49] border border-[#021C49]/10 dark:border-[#D4B98C]/20 shadow-sm hover:shadow-xl hover:border-[#D4B98C] dark:hover:border-[#D4B98C] transition-all duration-300"
              >
                <div className="flex gap-4 sm:gap-5 items-start">
                  {/* Logo Frame */}
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-2xl bg-[#FAF6F0] dark:bg-[#031334] border border-[#021C49]/10 dark:border-[#D4B98C]/20 p-2.5 flex items-center justify-center overflow-hidden relative">
                      {item?.logo && !failedLogos.has(index) ? (
                        <Image
                          src={item.logo}
                          alt={getSafeText(item.place)}
                          width={56}
                          height={56}
                          onError={() => handleImageError(index)}
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <LogoPlaceholder />
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="mb-1 flex items-start justify-between gap-3">
                      <h3 className="min-w-0 break-words text-base font-bold text-[#021C49] dark:text-[#FAF6F0] sm:text-lg">
                        {getSafeText(item.title)}
                      </h3>
                      {showScoreBadge && (
                        <span className="shrink-0 whitespace-nowrap rounded-full border border-[#D4B98C]/40 bg-[#D4B98C]/20 px-2.5 py-1 text-sm font-semibold tabular-nums text-[#021C49] dark:text-[#FAF6F0] sm:px-3 sm:text-base">
                          {scoreText}
                        </span>
                      )}
                    </div>
                    <div className="mb-3 flex items-start gap-1.5 text-sm text-[#021C49]/75 dark:text-[#FAF6F0]/80">
                      <MapPin size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{getSafeText(item.place)}</span>
                    </div>

                    {period && (
                      <div className="flex items-center gap-1.5 text-sm text-[#021C49]/75 dark:text-[#FAF6F0]/80">
                        <Calendar size={13} aria-hidden="true" />
                        <span>{period}</span>
                      </div>
                    )}

                    {item.description && (
                      <p className="text-xs sm:text-sm text-[#021C49]/80 dark:text-[#FAF6F0]/80 leading-relaxed">
                        {getSafeText(item.description)}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
