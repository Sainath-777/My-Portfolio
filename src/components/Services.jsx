"use client";

import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import Link from "next/link";
import { getServiceSlug } from "../lib/slugs";
import { SHOW_ALL_PRICES } from "../lib/config";
import content from "../i18n/content.json";
import {
  CheckCircle,
  ArrowRight,
  Clock,
  Layers,
  Code,
  Palette,
  Smartphone,
  ShoppingCart,
  Layout,
  Settings,
  ShieldCheck,
  Rocket,
  TrendingUp,
  Sparkles,
  Compass,
  Cpu
} from "lucide-react";
import { useState } from "react";

export default function Services({ hideHeader = false }) {
  const { t, i18n } = useTranslation();
  const [hoveredService, setHoveredService] = useState(null);

  // Deterministic UI dictionary resolver to eliminate SSR hydration mismatches
  const getUi = (key) => {
    const isTa = i18n.language === "ta";
    const item = content?.services?.ui?.[key];
    if (item && typeof item === "object") {
      return isTa ? (item.ta || item.en) : (item.en || item.ta);
    }
    return "";
  };

  const txt = (key) => {
    const val = t(key, { returnObjects: true });
    if (!val) return "";
    if (typeof val === "object" && val !== null) {
      return val[i18n.language] || val.en || Object.values(val)[0];
    }
    return typeof val === "string" && val !== key ? val : "";
  };

  const services = (t("services.list", { returnObjects: true }) || []).filter(
    service => service.visibility === "public" || !service.visibility || service.visibleToPublic === true
  );

  const getFormattedPrice = (priceData) => {
    if (!priceData) return null;
    if (typeof priceData === "string") return priceData;
    if (typeof priceData === "object") {
      return priceData[i18n.language] || priceData.en || null;
    }
    return null;
  };

  const getServiceIcon = (iconName) => {
    const iconMap = {
      code: <Code className="w-6 h-6" />,
      layers: <Layers className="w-6 h-6" />,
      layout: <Layout className="w-6 h-6" />,
      settings: <Settings className="w-6 h-6" />,
      shield: <ShieldCheck className="w-6 h-6" />,
      default: <Rocket className="w-6 h-6" />,
      smartphone: <Smartphone className="w-6 h-6" />,
      "shopping-cart": <ShoppingCart className="w-6 h-6" />,
      palette: <Palette className="w-6 h-6" />,
      refresh: <TrendingUp className="w-6 h-6" />
    };
    return iconMap[iconName] || iconMap.default;
  };

  // Harmonious theme accents tailored to Royal Navy & Champagne Gold
  const serviceThemes = {
    "cms": {
      accent: "text-[#B99A68] dark:text-[#D4B98C]",
      bg: "bg-[#D4B98C]/15 dark:bg-[#D4B98C]/15",
      border: "border-[#D4B98C]/30",
      hoverBorder: "hover:border-[#D4B98C]",
      glow: "hover:shadow-[#D4B98C]/10"
    },
    "web-development": {
      accent: "text-[#021C49] dark:text-[#D4B98C]",
      bg: "bg-[#021C49]/10 dark:bg-[#D4B98C]/15",
      border: "border-[#021C49]/20 dark:border-[#D4B98C]/30",
      hoverBorder: "hover:border-[#D4B98C]",
      glow: "hover:shadow-[#D4B98C]/10"
    },
    "fullstack": {
      accent: "text-[#021C49] dark:text-[#FAF6F0]",
      bg: "bg-[#021C49]/10 dark:bg-[#FAF6F0]/10",
      border: "border-[#021C49]/20 dark:border-[#FAF6F0]/20",
      hoverBorder: "hover:border-[#D4B98C]",
      glow: "hover:shadow-[#D4B98C]/10"
    },
    "ecommerce": {
      accent: "text-[#0D9488] dark:text-[#5EEAD4]",
      bg: "bg-[#0D9488]/10 dark:bg-[#0D9488]/15",
      border: "border-[#0D9488]/20",
      hoverBorder: "hover:border-[#D4B98C]",
      glow: "hover:shadow-[#D4B98C]/10"
    },
    "maintenance": {
      accent: "text-[#0284C7] dark:text-[#38BDF8]",
      bg: "bg-[#0284C7]/10 dark:bg-[#0284C7]/15",
      border: "border-[#0284C7]/20",
      hoverBorder: "hover:border-[#D4B98C]",
      glow: "hover:shadow-[#D4B98C]/10"
    },
    "ui-ux": {
      accent: "text-[#B99A68] dark:text-[#D4B98C]",
      bg: "bg-[#D4B98C]/15 dark:bg-[#D4B98C]/15",
      border: "border-[#D4B98C]/30",
      hoverBorder: "hover:border-[#D4B98C]",
      glow: "hover:shadow-[#D4B98C]/10"
    },
    "pwa": {
      accent: "text-[#6366F1] dark:text-[#A5B4FC]",
      bg: "bg-[#6366F1]/10 dark:bg-[#6366F1]/15",
      border: "border-[#6366F1]/20",
      hoverBorder: "hover:border-[#D4B98C]",
      glow: "hover:shadow-[#D4B98C]/10"
    },
    "modernization": {
      accent: "text-[#0891B2] dark:text-[#67E8F9]",
      bg: "bg-[#0891B2]/10 dark:bg-[#0891B2]/15",
      border: "border-[#0891B2]/20",
      hoverBorder: "hover:border-[#D4B98C]",
      glow: "hover:shadow-[#D4B98C]/10"
    }
  };

  return (
    <section id="services" className={`px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto ${hideHeader ? "pb-20 md:pb-28 pt-0" : "py-20 md:py-28"}`}>
      {/* Section Header - Only rendered if not hidden */}
      {!hideHeader && (
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/70 dark:bg-[#021C49]/60 border border-[#021C49]/15 dark:border-[#D4B98C]/30 text-[#021C49] dark:text-[#D4B98C] text-xs font-semibold shadow-xs mb-4"
          >
            <Compass size={14} />
            <span>{txt("services.buttontitle")}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#021C49] dark:text-[#FAF6F0] mb-4"
          >
            {txt("services.title")}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-[#021C49]/80 dark:text-[#FAF6F0]/80 max-w-2xl mx-auto leading-relaxed"
          >
            {txt("services.subtitle")}
          </motion.p>
        </div>
      )}

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {services.map((service, index) => {
          if (!service || !service.id) return null;

          const theme = serviceThemes[service.id] || serviceThemes["web-development"];
          const servicePrice = getFormattedPrice(service.price);
          const serviceTimeline = service.timeline?.[i18n.language] || service.timeline?.en;
          const title = service.title?.[i18n.language] || service.title?.en;
          const desc = service.description?.[i18n.language] || service.description?.en;
          const features = service.features?.[i18n.language] || service.features?.en || [];
          const techList = service.technologies?.[i18n.language] || service.technologies?.en || [];
          const serviceHref = i18n.language === "ta" ? `/சேவைகள்/${getServiceSlug(service.id, "ta")}` : `/services/${service.id}`;

          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
              className="group relative flex flex-col justify-between h-full rounded-[2rem] p-7 sm:p-8 bg-white/90 dark:bg-[#021C49]/80 border border-[#021C49]/10 dark:border-[#D4B98C]/20 shadow-sm hover:shadow-xl hover:border-[#D4B98C] dark:hover:border-[#D4B98C] transition-all duration-300 backdrop-blur-md overflow-hidden"
            >
              {/* Subtle Ambient Background Gradient on Hover */}
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 rounded-full bg-[#D4B98C]/10 dark:bg-[#D4B98C]/15 filter blur-3xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />

              <div>
                {/* Header Icon & Timeline Tag */}
                <div className="flex items-center justify-between mb-6">
                  <Link
                    href={serviceHref}
                    className={`w-14 h-14 rounded-2xl ${theme.bg} ${theme.accent} flex items-center justify-center group-hover:scale-105 transition-transform duration-300 shadow-xs border ${theme.border}`}
                  >
                    {getServiceIcon(service.icon)}
                  </Link>

                  {serviceTimeline && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6F0] dark:bg-[#031334] text-[#021C49]/70 dark:text-[#FAF6F0]/70 text-xs font-medium border border-[#021C49]/10 dark:border-[#D4B98C]/20 whitespace-nowrap flex-shrink-0">
                      <Clock size={12} className="text-[#021C49] dark:text-[#D4B98C] flex-shrink-0" />
                      <span className="pr-0.5">{serviceTimeline}</span>
                    </span>
                  )}
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-[#021C49] dark:text-[#FAF6F0] mb-2.5 group-hover:text-[#B99A68] dark:group-hover:text-[#D4B98C] transition-colors">
                  <Link href={serviceHref}>
                    {title}
                  </Link>
                </h3>
                <p className="text-xs sm:text-sm text-[#021C49]/70 dark:text-[#FAF6F0]/70 leading-relaxed mb-5">
                  {desc}
                </p>

                {/* Technology Badges (Organic Credibility Chips) */}
                {Array.isArray(techList) && techList.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {techList.slice(0, 3).map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[11px] font-medium bg-[#021C49]/5 dark:bg-[#FAF6F0]/5 text-[#021C49]/80 dark:text-[#D4B98C] border border-[#021C49]/10 dark:border-[#D4B98C]/20"
                      >
                        <Cpu size={10} className="text-[#021C49]/40 dark:text-[#FAF6F0]/40" />
                        {tech}
                      </span>
                    ))}
                    {techList.length > 3 && (
                      <span className="px-1.5 py-0.5 rounded-lg text-[10px] text-[#021C49]/75 dark:text-[#FAF6F0]/75 font-medium border border-[#021C49]/10 dark:border-[#D4B98C]/20">
                        +{techList.length - 3}
                      </span>
                    )}
                  </div>
                )}

                {/* Features List */}
                {Array.isArray(features) && features.length > 0 && (
                  <ul className="space-y-2.5 mb-8">
                    {features.slice(0, 4).map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs text-[#021C49]/80 dark:text-[#FAF6F0]/80 leading-relaxed">
                        <CheckCircle size={14} className="text-[#021C49] dark:text-[#D4B98C] flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Price & Localized Action Footer */}
              {(() => {
                const isMaintenance = service.id === "maintenance";
                const shouldDisplayPrice = SHOW_ALL_PRICES || isMaintenance;
                const priceLabel = shouldDisplayPrice ? getUi("startingAt") : getUi("estimate");
                const priceDisplay = shouldDisplayPrice && servicePrice ? servicePrice : getUi("customScope");
                const learnMoreText = getUi("learnMore");

                return (
                  <div className="pt-5 border-t border-[#021C49]/10 dark:border-[#D4B98C]/20 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                    <div className="flex flex-col min-w-0 flex-1 pr-1">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#021C49]/75 dark:text-[#FAF6F0]/75 mb-0.5">
                        {priceLabel}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#021C49] dark:text-[#FAF6F0] leading-snug">
                        {priceDisplay}
                      </span>
                    </div>

                    <Link
                      href={serviceHref}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#021C49]/5 hover:bg-[#021C49] hover:text-[#F3E8DC] dark:bg-[#FAF6F0]/5 dark:hover:bg-[#D4B98C] dark:hover:text-[#021C49] text-[#021C49] dark:text-[#FAF6F0] border border-[#021C49]/15 dark:border-[#D4B98C]/30 transition-all duration-300 shadow-xs hover:shadow-md flex-shrink-0 whitespace-nowrap"
                    >
                      <span>{learnMoreText}</span>
                      <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                );
              })()}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}