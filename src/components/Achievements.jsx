"use client";

import useT from "../i18n/useT";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import Achievement from "../icons/AchievementIcon";
import { Trophy, Calendar, MapPin } from "lucide-react";
import { useMemo, useCallback } from "react";

export default function Achievements() {
  const txt = useT();
  const { t, i18n } = useTranslation();

  const items = useMemo(() => {
    const list = t("achievements.items", { returnObjects: true });
    return Array.isArray(list) ? list : [];
  }, [t]);

  const getSafeText = useCallback(
    (obj, fallback = "") => {
      if (!obj) return fallback;
      if (typeof obj === "string") return obj;
      return obj[i18n.language] || obj.en || fallback;
    },
    [i18n.language]
  );

  return (
    <section id="achievements" className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-20 md:pb-28 relative">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/70 dark:bg-[#021C49]/60 border border-[#021C49]/15 dark:border-[#D4B98C]/30 text-[#021C49] dark:text-[#D4B98C] text-xs font-semibold shadow-xs mb-4">
          <Trophy size={14} className="text-[#021C49] dark:text-[#D4B98C]" />
          <span>{txt("achievements.toptitle")}</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#021C49] dark:text-[#FAF6F0] mb-4">
          {txt("achievements.title")}
        </h2>

        <p className="text-base sm:text-lg text-[#021C49]/80 dark:text-[#FAF6F0]/80 max-w-2xl mx-auto leading-relaxed">
          {txt("achievements.subtitle")}
        </p>
      </div>

      {/* Two-Column Sticky Split-Screen Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
        {/* LEFT COLUMN: STICKY ILLUSTRATION (5 Cols) */}
        <div className="lg:col-span-5 relative order-1 lg:order-1">
          <div className="lg:sticky lg:top-28 h-fit will-change-transform flex justify-center">
            <div className="relative w-full max-w-md p-4 sm:p-6 rounded-3xl bg-white/90 dark:bg-[#021C49] border border-[#021C49]/10 dark:border-[#D4B98C]/20 shadow-sm backdrop-blur-md">
              <div className="flex justify-center p-2">
                <Achievement size={380} />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: SCROLLING ACHIEVEMENTS STREAM (7 Cols) */}
        <div className="lg:col-span-7 order-2 lg:order-2 space-y-5">
          {items.map((item, index) => (
            <motion.div
              key={`achieve-${index}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="rounded-3xl p-6 bg-white/90 dark:bg-[#021C49] border border-[#021C49]/10 dark:border-[#D4B98C]/20 shadow-sm hover:shadow-xl hover:border-[#D4B98C] dark:hover:border-[#D4B98C] transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row gap-5 items-start">
                {/* Icon / Logo */}
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-2xl p-2.5 flex items-center justify-center bg-[#FAF6F0] dark:bg-[#031334] border border-[#021C49]/10 dark:border-[#D4B98C]/20 overflow-hidden">
                    {item.logo ? (
                      <img
                        src={item.logo}
                        alt={getSafeText(item.title)}
                        className="w-full h-full object-contain"
                        loading="lazy"
                      />
                    ) : (
                      <Trophy className="w-7 h-7 text-[#021C49] dark:text-[#D4B98C]" />
                    )}
                  </div>
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between mb-2 gap-2">
                    <div className="flex items-center gap-1.5 text-xs font-mono text-[#021C49]/75 dark:text-[#FAF6F0]/80 font-medium">
                      <Calendar size={13} className="text-[#021C49] dark:text-[#D4B98C]" />
                      <span>{getSafeText(item.year)}</span>
                    </div>

                    {item.result && (
                      <span className="px-2.5 py-1 rounded-full bg-[#D4B98C]/20 dark:bg-[#D4B98C]/20 text-[#021C49] dark:text-[#D4B98C] text-[11px] font-semibold border border-[#D4B98C]/40 dark:border-[#D4B98C]/40">
                        {getSafeText(item.result)}
                      </span>
                    )}
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#021C49] dark:text-[#FAF6F0] mb-1">
                    {getSafeText(item.title)}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs text-[#021C49]/70 dark:text-[#FAF6F0]/70 font-medium mb-3">
                    <MapPin size={13} className="text-[#021C49]/40 dark:text-[#FAF6F0]/40 flex-shrink-0" />
                    <span>{getSafeText(item.place)}</span>
                  </div>

                  {item.description && (
                    <p className="text-xs sm:text-sm text-[#021C49]/80 dark:text-[#FAF6F0]/80 leading-relaxed">
                      {getSafeText(item.description)}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}