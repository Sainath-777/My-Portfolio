"use client";

import useT from "../i18n/useT";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import Image from "next/image";
import ExperienceImage from "../icons/Experience";
import { Briefcase, Calendar, MapPin, Building, Sparkles } from "lucide-react";
import { useMemo, useCallback, useState } from "react";

export default function Experience() {
  const txt = useT();
  const { t, i18n } = useTranslation();
  const [failedLogos, setFailedLogos] = useState(new Set());

  const items = useMemo(() => {
    const list = t("experience.items", { returnObjects: true });
    return Array.isArray(list) ? list : [];
  }, [t]);

  const handleImageError = useCallback((index) => {
    setFailedLogos((prev) => new Set([...prev, index]));
  }, []);

  const getSafeText = useCallback(
    (obj, fallback = "") => {
      if (!obj) return fallback;
      if (typeof obj === "string") return obj;
      return obj[i18n.language] || obj.en || fallback;
    },
    [i18n.language]
  );

  return (
    <section id="experience" className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-20 md:pb-28 relative">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/70 dark:bg-[#021C49]/60 border border-[#021C49]/15 dark:border-[#D4B98C]/30 text-[#021C49] dark:text-[#D4B98C] text-xs font-semibold shadow-xs mb-4">
          <Briefcase size={14} className="text-[#021C49] dark:text-[#D4B98C]" />
          <span>{txt("experience.badge")}</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#021C49] dark:text-[#FAF6F0] mb-4">
          {txt("experience.title")}
        </h2>

        <p className="text-base sm:text-lg text-[#021C49]/80 dark:text-[#FAF6F0]/80 max-w-2xl mx-auto leading-relaxed">
          {txt("experience.subtitle")}
        </p>
      </div>

      {/* Two-Column Sticky Split-Screen Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
        {/* EXPERIENCE STREAM (Left on Desktop, After Image on Mobile) */}
        <div className="lg:col-span-7 order-2 lg:order-1 space-y-5">
          {items.map((item, index) => {
            const techs = item.technologies?.[i18n.language]
              ? item.technologies[i18n.language].split(",").map((s) => s.trim())
              : item.technologies?.en
              ? item.technologies.en.split(",").map((s) => s.trim())
              : [];

            return (
              <motion.div
                key={`exp-${index}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="rounded-3xl p-6 bg-white/90 dark:bg-[#021C49] border border-[#021C49]/10 dark:border-[#D4B98C]/20 shadow-sm hover:shadow-xl hover:border-[#D4B98C] dark:hover:border-[#D4B98C] transition-all duration-300"
              >
                <div className="flex gap-4 sm:gap-5 items-start">
                  {/* Company Logo Frame */}
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-2xl bg-[#FAF6F0] dark:bg-[#031334] border border-[#021C49]/10 dark:border-[#D4B98C]/20 p-2 flex items-center justify-center overflow-hidden shadow-xs relative">
                      {item?.logo && !failedLogos.has(index) ? (
                        <Image
                          src={item.logo}
                          alt={getSafeText(item.company)}
                          width={56}
                          height={56}
                          onError={() => handleImageError(index)}
                          className="w-full h-full object-contain rounded-xl"
                        />
                      ) : (
                        <div className="w-full h-full rounded-xl bg-[#021C49]/10 dark:bg-[#FAF6F0]/10 flex items-center justify-center text-[#021C49] dark:text-[#D4B98C]">
                          <Building size={22} />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-1.5 text-xs font-mono text-[#021C49]/75 dark:text-[#FAF6F0]/80 font-medium">
                        <Calendar size={13} className="text-[#021C49] dark:text-[#D4B98C]" />
                        <span>{getSafeText(item.duration)}</span>
                      </div>

                      {item.current && (
                        <span className="self-start sm:self-auto px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold border border-emerald-200 dark:border-emerald-800">
                          {txt("experience.currentLabel")}
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-[#021C49] dark:text-[#FAF6F0] mb-1">
                      {getSafeText(item.role)}
                    </h3>

                    <div className="flex items-center gap-1.5 text-xs text-[#021C49]/70 dark:text-[#FAF6F0]/70 font-medium mb-3">
                      <Building size={13} className="text-[#021C49]/40 dark:text-[#FAF6F0]/40 flex-shrink-0" />
                      <span>{getSafeText(item.company)}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#021C49]/80 dark:text-[#FAF6F0]/80 leading-relaxed mb-4">
                      {getSafeText(item.description)}
                    </p>

                    {techs.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {techs.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 bg-[#021C49]/5 dark:bg-[#FAF6F0]/5 text-[#021C49]/80 dark:text-[#D4B98C] rounded-lg text-[11px] font-medium border border-[#021C49]/10 dark:border-[#D4B98C]/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* RIGHT COLUMN: STICKY ILLUSTRATION (Right on Desktop, Before Content on Mobile) */}
        <div className="lg:col-span-5 relative order-1 lg:order-2">
          <div className="lg:sticky lg:top-28 h-fit will-change-transform flex justify-center">
            <div className="relative w-full max-w-md p-4 sm:p-6 rounded-3xl bg-white/90 dark:bg-[#021C49] border border-[#021C49]/10 dark:border-[#D4B98C]/20 shadow-sm backdrop-blur-md">
              <div className="flex justify-center p-2">
                <ExperienceImage size={420} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
