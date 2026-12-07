"use client";

import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Services from "../../components/Services";
import {
  Star,
  Shield,
  Clock,
  CheckCircle,
  Award,
  Users,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Mail,
  Quote,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Layers,
  Code2,
  Cpu,
  Lock,
  Compass,
  FileCheck,
  Check
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import content from "../../i18n/content.json";

export default function ServicesPageClient() {
  const { t, i18n } = useTranslation();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const autoPlayRef = useRef(null);

  // Safe UI dictionary helper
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

  // Synchronize scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      const scrollPercentage = totalScroll > 0 ? (currentScroll / totalScroll) * 100 : 0;
      setScrollProgress(scrollPercentage);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const benefits = t("services.benefits.items", { returnObjects: true }) || [];
  const testimonials = t("services.testimonials.items", { returnObjects: true }) || [];
  const workflowSteps = content?.services?.workflow?.steps || [];
  const faqs = content?.services?.faqs?.items || [];

  // Testimonial auto-play
  useEffect(() => {
    if (testimonials.length <= 1) return;

    const startAutoPlay = () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
      autoPlayRef.current = setInterval(() => {
        if (!isHovered) {
          setCurrentTestimonialIndex((prev) =>
            prev === testimonials.length - 1 ? 0 : prev + 1
          );
        }
      }, 6000);
    };

    startAutoPlay();
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [testimonials.length, isHovered]);

  const nextTestimonial = () => {
    setCurrentTestimonialIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentTestimonialIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const toggleFaq = (index) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  // Distinct themed palettes for why-choose-me benefits
  const benefitThemes = [
    {
      bg: "bg-emerald-500/10 dark:bg-emerald-500/15",
      text: "text-emerald-600 dark:text-emerald-400",
      border: "border-emerald-500/20",
      icon: <CheckCircle className="w-5 h-5" />
    },
    {
      bg: "bg-[#D4B98C]/15 dark:bg-[#D4B98C]/15",
      text: "text-[#B99A68] dark:text-[#D4B98C]",
      border: "border-[#D4B98C]/30",
      icon: <Clock className="w-5 h-5" />
    },
    {
      bg: "bg-[#021C49]/5 dark:bg-white/5",
      text: "text-[#021C49] dark:text-[#D4B98C]",
      border: "border-[#021C49]/15 dark:border-[#D4B98C]/25",
      icon: <Shield className="w-5 h-5" />
    },
    {
      bg: "bg-[#B99A68]/15 dark:bg-[#B99A68]/20",
      text: "text-[#B99A68] dark:text-[#D4B98C]",
      border: "border-[#B99A68]/30",
      icon: <Award className="w-5 h-5" />
    },
    {
      bg: "bg-[#021C49]/5 dark:bg-white/5",
      text: "text-[#021C49] dark:text-[#FAF6F0]",
      border: "border-[#021C49]/10 dark:border-white/10",
      icon: <Users className="w-5 h-5" />
    },
    {
      bg: "bg-[#D4B98C]/20 dark:bg-[#D4B98C]/15",
      text: "text-[#021C49] dark:text-[#D4B98C]",
      border: "border-[#D4B98C]/30",
      icon: <TrendingUp className="w-5 h-5" />
    }
  ];

  return (
    <>
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-[#021C49]/10 dark:bg-[#D4B98C]/20 z-50">
        <motion.div
          className="h-full bg-[#021C49] dark:bg-[#D4B98C]"
          style={{ width: `${scrollProgress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>

      <Navbar />

      <main className="pt-16 md:pt-20 bg-[#F3E8DC] dark:bg-[#031334] text-[#021C49] dark:text-[#FAF6F0] min-h-screen transition-colors duration-300">
        {/* =========================================
            HERO: Human-Crafted Engineering Studio
            ========================================= */}
        <section className="relative px-4 sm:px-6 min-h-[calc(100vh-4rem)] md:min-h-[calc(100vh-5rem)] flex flex-col justify-center items-center py-16 md:py-24 border-b border-[#021C49]/10 dark:border-[#D4B98C]/20 overflow-hidden">
          {/* Subtle Ambient Lighting Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#D4B98C]/15 dark:bg-[#D4B98C]/10 rounded-full blur-[140px] pointer-events-none -z-10" />

          <div className="max-w-5xl mx-auto text-center w-full">
            {/* Top Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 dark:bg-[#021C49]/60 border border-[#021C49]/15 dark:border-[#D4B98C]/30 text-[#021C49] dark:text-[#D4B98C] text-xs sm:text-sm font-semibold mb-6 shadow-xs"
            >
              <Sparkles size={14} className="text-[#021C49] dark:text-[#D4B98C]" />
              <span>{txt("services.buttontitle")}</span>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#021C49] dark:text-[#FAF6F0] mb-6 leading-tight"
            >
              {txt("services.title")}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-[#021C49]/80 dark:text-[#FAF6F0]/80 max-w-3xl mx-auto mb-10 leading-relaxed font-normal"
            >
              {txt("services.subtitle")}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap justify-center items-center gap-3.5"
            >
              <a
                href="#services-catalog"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#021C49] hover:bg-[#031334] text-[#F3E8DC] dark:bg-[#D4B98C] dark:hover:bg-[#B99A68] dark:text-[#021C49] rounded-xl font-semibold shadow-md hover:scale-[1.02] transition-all duration-200 text-sm sm:text-base cursor-pointer"
              >
                <span>{txt("services.browse")}</span>
                <ArrowRight size={16} />
              </a>

              <Link
                href={i18n.language === "ta" ? "/தொடர்பு" : "/contact"}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-[#021C49]/15 dark:border-[#D4B98C]/30 bg-white/90 dark:bg-[#021C49] text-[#021C49] dark:text-[#FAF6F0] font-semibold hover:border-[#D4B98C] transition-all duration-200 shadow-xs text-sm sm:text-base"
              >
                <Mail size={16} className="text-[#021C49] dark:text-[#D4B98C]" />
                <span>{txt("services.requestProposal")}</span>
              </Link>
            </motion.div>

            {/* Downward Scroll Cue */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="pt-8 sm:pt-12 flex justify-center"
            >
              <a
                href="#services-catalog"
                className="inline-flex flex-col items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#021C49]/75 dark:text-[#FAF6F0]/75 hover:text-[#021C49] dark:hover:text-[#D4B98C] transition-colors cursor-pointer group"
                aria-label={txt("services.scrollExplore")}
              >
                <span>{txt("services.scrollExplore")}</span>
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ChevronDown size={18} className="group-hover:translate-y-0.5 transition-transform" />
                </motion.div>
              </a>
            </motion.div>
          </div>
        </section>

        {/* =========================================
            SERVICES CATALOG
            ========================================= */}
        <div id="services-catalog" className="scroll-mt-20 pt-16 md:pt-24">
          <Services hideHeader={true} />
        </div>

        {/* =========================================
            ENGINEERED METHODOLOGY (How We Work)
            ========================================= */}
        {workflowSteps.length > 0 && (
          <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-18 md:py-26 border-t border-[#021C49]/10 dark:border-[#D4B98C]/20">
            <div className="text-center mb-14 md:mb-18 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/70 dark:bg-[#021C49]/60 border border-[#021C49]/15 dark:border-[#D4B98C]/30 text-[#021C49] dark:text-[#D4B98C] text-xs font-semibold uppercase tracking-wider mb-3 shadow-xs">
                <Compass size={13} className="text-[#021C49] dark:text-[#D4B98C]" />
                <span>{content?.services?.workflow?.badge?.[i18n.language] || content?.services?.workflow?.badge?.en}</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#021C49] dark:text-[#FAF6F0] mb-4">
                {content?.services?.workflow?.title?.[i18n.language] || content?.services?.workflow?.title?.en}
              </h2>
              <p className="text-base sm:text-lg text-[#021C49]/80 dark:text-[#FAF6F0]/80 leading-relaxed">
                {content?.services?.workflow?.subtitle?.[i18n.language] || content?.services?.workflow?.subtitle?.en}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {workflowSteps.map((stepItem, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="rounded-3xl p-7 bg-white/90 dark:bg-[#021C49] border border-[#021C49]/10 dark:border-[#D4B98C]/20 shadow-sm relative flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-[#021C49]/10 dark:bg-[#D4B98C]/15 text-[#021C49] dark:text-[#D4B98C] font-extrabold text-lg flex items-center justify-center mb-5 border border-[#021C49]/15 dark:border-[#D4B98C]/30">
                      {stepItem.step}
                    </div>
                    <h3 className="text-lg font-bold text-[#021C49] dark:text-[#FAF6F0] mb-2.5">
                      {stepItem.title?.[i18n.language] || stepItem.title?.en}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#021C49]/70 dark:text-[#FAF6F0]/70 leading-relaxed">
                      {stepItem.description?.[i18n.language] || stepItem.description?.en}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#021C49]/10 dark:border-[#D4B98C]/15 flex items-center gap-1.5 text-xs text-[#021C49] dark:text-[#D4B98C] font-medium">
                    <Check size={13} />
                    <span>{txt("services.milestoneVerified")}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* =========================================
            WHY CHOOSE ME (Core Benefits)
            ========================================= */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-18 md:py-24 border-t border-[#021C49]/10 dark:border-[#D4B98C]/20">
          <div className="text-center mb-14 md:mb-18 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#021C49] dark:text-[#FAF6F0] mb-4">
              {txt("services.chooseservices")}
            </h2>
            <p className="text-base sm:text-lg text-[#021C49]/80 dark:text-[#FAF6F0]/80 leading-relaxed">
              {txt("services.chooseservicespara")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {benefits.map((benefit, index) => {
              const theme = benefitThemes[index % benefitThemes.length];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="rounded-3xl p-7 sm:p-8 bg-white/90 dark:bg-[#021C49] border border-[#021C49]/10 dark:border-[#D4B98C]/20 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className={`w-12 h-12 rounded-2xl ${theme.bg} ${theme.text} flex items-center justify-center mb-5 border ${theme.border}`}>
                    {theme.icon}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#021C49] dark:text-[#FAF6F0] mb-2.5">
                    {benefit.title?.[i18n.language] || benefit.title?.en}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#021C49]/70 dark:text-[#FAF6F0]/70 leading-relaxed">
                    {benefit.description?.[i18n.language] || benefit.description?.en}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* =========================================
            TESTIMONIALS (Executive Slider)
            ========================================= */}
        {testimonials.length > 0 && (
          <section className="py-18 md:py-24 bg-[#FAF6F0]/70 dark:bg-[#021C49]/40 border-t border-b border-[#021C49]/10 dark:border-[#D4B98C]/20 relative overflow-hidden">
            <div className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
              <div className="text-center mb-12 md:mb-16">
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/70 dark:bg-[#021C49]/60 border border-[#021C49]/15 dark:border-[#D4B98C]/30 text-[#021C49] dark:text-[#D4B98C] text-xs font-semibold mb-3 shadow-xs">
                  <Star size={13} className="fill-[#D4B98C] text-[#D4B98C]" />
                  <span>{txt("services.Testimonials")}</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#021C49] dark:text-[#FAF6F0] mb-3">
                  {txt("services.clientsSay")}
                </h2>
                <p className="text-sm sm:text-base text-[#021C49]/80 dark:text-[#FAF6F0]/80 max-w-2xl mx-auto">
                  {txt("services.clientsSayPara")}
                </p>
              </div>

              {/* Card Container */}
              <div
                className="relative"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTestimonialIndex}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35 }}
                    className="max-w-3xl mx-auto rounded-[2.5rem] p-8 sm:p-12 bg-white/90 dark:bg-[#021C49] border border-[#021C49]/10 dark:border-[#D4B98C]/20 shadow-xl relative"
                  >
                    <Quote className="absolute top-6 right-8 w-12 h-12 text-[#021C49]/10 dark:text-[#D4B98C]/15 pointer-events-none" />

                    {/* Star Rating */}
                    <div className="flex items-center gap-1 mb-6">
                      {[...Array(testimonials[currentTestimonialIndex]?.rating || 5)].map((_, i) => (
                        <Star key={i} size={18} className="fill-[#D4B98C] text-[#D4B98C]" />
                      ))}
                    </div>

                    {/* Content */}
                    <p className="text-base sm:text-lg text-[#021C49]/90 dark:text-[#FAF6F0]/90 mb-8 leading-relaxed italic">
                      "{testimonials[currentTestimonialIndex]?.content?.[i18n.language] ||
                        testimonials[currentTestimonialIndex]?.content?.en}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-4 pt-6 border-t border-[#021C49]/10 dark:border-[#D4B98C]/15">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#021C49] to-[#031334] dark:from-[#D4B98C] dark:to-[#B99A68] flex items-center justify-center text-white dark:text-[#021C49] font-bold text-lg shadow-sm flex-shrink-0">
                        {(testimonials[currentTestimonialIndex]?.name?.[i18n.language] ||
                          testimonials[currentTestimonialIndex]?.name?.en).charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-[#021C49] dark:text-[#FAF6F0] text-base sm:text-lg">
                          {testimonials[currentTestimonialIndex]?.name?.[i18n.language] ||
                            testimonials[currentTestimonialIndex]?.name?.en}
                        </div>
                        <div className="text-xs sm:text-sm text-[#021C49]/60 dark:text-[#FAF6F0]/60">
                          {testimonials[currentTestimonialIndex]?.role?.[i18n.language] ||
                            testimonials[currentTestimonialIndex]?.role?.en}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Tactile Navigation Buttons */}
                <button
                  onClick={prevTestimonial}
                  aria-label={txt("services.prevTestimonial")}
                  className="absolute left-0 sm:-left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white dark:bg-[#021C49] shadow-md border border-[#021C49]/10 dark:border-[#D4B98C]/20 flex items-center justify-center text-[#021C49] dark:text-[#FAF6F0] hover:scale-105 transition-all cursor-pointer"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={nextTestimonial}
                  aria-label={txt("services.nextTestimonial")}
                  className="absolute right-0 sm:-right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white dark:bg-[#021C49] shadow-md border border-[#021C49]/10 dark:border-[#D4B98C]/20 flex items-center justify-center text-[#021C49] dark:text-[#FAF6F0] hover:scale-105 transition-all cursor-pointer"
                >
                  <ChevronRight size={20} />
                </button>

                {/* Dots */}
                <div className="flex justify-center items-center gap-2 mt-8">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonialIndex(index)}
                      aria-label={txt("services.goToTestimonial").replace("{index}", String(index + 1))}
                      className={`transition-all duration-300 ${index === currentTestimonialIndex
                          ? "w-8 h-2 bg-[#021C49] dark:bg-[#D4B98C] rounded-full"
                          : "w-2 h-2 bg-[#021C49]/20 dark:bg-[#FAF6F0]/20 rounded-full hover:bg-[#021C49]/40"
                        }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* =========================================
            FREQUENTLY ASKED QUESTIONS (FAQ Accordion)
            ========================================= */}
        {faqs.length > 0 && (
          <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto py-18 md:py-26">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/70 dark:bg-[#021C49]/60 border border-[#021C49]/15 dark:border-[#D4B98C]/30 text-[#021C49] dark:text-[#D4B98C] text-xs font-semibold uppercase tracking-wider mb-3 shadow-xs">
                <FileCheck size={13} className="text-[#021C49] dark:text-[#D4B98C]" />
                <span>{content?.services?.faqs?.badge?.[i18n.language] || content?.services?.faqs?.badge?.en}</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#021C49] dark:text-[#FAF6F0] mb-3">
                {content?.services?.faqs?.title?.[i18n.language] || content?.services?.faqs?.title?.en}
              </h2>
              <p className="text-sm sm:text-base text-[#021C49]/80 dark:text-[#FAF6F0]/80">
                {content?.services?.faqs?.subtitle?.[i18n.language] || content?.services?.faqs?.subtitle?.en}
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, fIdx) => {
                const isOpen = openFaqIndex === fIdx;
                return (
                  <div
                    key={fIdx}
                    className="rounded-2xl border border-[#021C49]/10 dark:border-[#D4B98C]/20 bg-white/90 dark:bg-[#021C49] overflow-hidden shadow-xs transition-all"
                  >
                    <button
                      onClick={() => toggleFaq(fIdx)}
                      className="w-full text-left p-6 sm:p-7 flex items-center justify-between gap-4 font-bold text-[#021C49] dark:text-[#FAF6F0] text-base sm:text-lg hover:text-[#B99A68] dark:hover:text-[#D4B98C] transition-colors cursor-pointer"
                    >
                      <span>{faq.question?.[i18n.language] || faq.question?.en}</span>
                      <ChevronDown
                        size={20}
                        className={`text-[#021C49]/40 dark:text-[#FAF6F0]/40 flex-shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-[#D4B98C]" : ""
                          }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          <div className="px-6 pb-6 sm:px-7 sm:pb-7 text-xs sm:text-sm text-[#021C49]/80 dark:text-[#FAF6F0]/80 leading-relaxed border-t border-[#021C49]/10 dark:border-[#D4B98C]/15 pt-4">
                            {faq.answer?.[i18n.language] || faq.answer?.en}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* =========================================
            FINAL EXECUTIVE CTA
            ========================================= */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-20 md:pb-28 pt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[2.5rem] bg-gradient-to-br from-[#021C49] via-[#031334] to-[#021C49] text-white p-10 sm:p-14 md:p-16 text-center border border-[#D4B98C]/30 shadow-2xl"
          >
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 leading-tight text-[#FAF6F0]">
                {txt("services.transform")}
              </h2>
              <p className="text-[#FAF6F0]/80 text-base sm:text-lg mb-8 leading-relaxed max-w-2xl mx-auto">
                {txt("services.transformPara")}
              </p>
              <div className="flex flex-col sm:flex-row gap-3.5 justify-center items-center">
                <Link
                  href={i18n.language === "ta" ? "/தொடர்பு" : "/contact"}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#D4B98C] hover:bg-[#B99A68] text-[#021C49] font-bold rounded-xl shadow-md hover:scale-[1.02] transition-all duration-200"
                >
                  <span>{txt("services.transformProject")}</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </>
  );
}
