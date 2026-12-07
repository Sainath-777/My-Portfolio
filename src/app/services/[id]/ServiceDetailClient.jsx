"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { getServiceSlug, toEnglishServiceSlug } from "../../../lib/slugs";
import { SHOW_ALL_PRICES } from "../../../lib/config";
import { contactEmail } from "../../../lib/contact";
import content from "../../../i18n/content.json";
import NotFoundIllustration from "../../../icons/NotFoundIllustration";
import { checkClientRateLimit, recordClientSubmission } from "../../../lib/clientRateLimit";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Clock,
  Shield,
  Zap,
  Calendar,
  ChevronRight,
  ExternalLink,
  Rocket,
  Code,
  Layers,
  Layout,
  Settings,
  ShieldCheck,
  Smartphone,
  ShoppingCart,
  Palette,
  Package,
  TrendingUp,
  Cpu,
  X,
  Send,
  Loader,
  Briefcase,
  Mail,
  Phone,
  MessageSquare,
  User,
  Building,
  HelpCircle,
  AlertCircle,
  Check,
  ChevronDown,
  FileCheck,
  Share2
} from "lucide-react";
import { validateField, validateContactForm } from "../../../lib/validation";

export default function ServiceDetailClient({ id }) {
  const { t, i18n } = useTranslation();
  const [showPlanPopup, setShowPlanPopup] = useState(false);
  const [selectedTier, setSelectedTier] = useState(null);
  const [selectedPlanDetails, setSelectedPlanDetails] = useState(null);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    planType: "",
    serviceId: id,
    submitted: false
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState("");
  const popupRef = useRef(null);
  const formStartTimeRef = useRef(Date.now());

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const err = validateField(field, value, i18n?.language);
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, formData[field], i18n?.language);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const services = content?.services?.list || [];
  const canonicalId = toEnglishServiceSlug(id);
  const service = services.find((s) => s.id === canonicalId || s.id === id);

  // Address bar normalization for language changes
  useEffect(() => {
    if (typeof window !== "undefined" && service) {
      try {
        const decodedPath = decodeURIComponent(window.location.pathname);
        const isTamil = i18n.language === "ta";
        if (isTamil && (decodedPath === `/சேவைகள்/${service.id}` || decodedPath.startsWith("/சேவைகள்/"))) {
          const tamilId = getServiceSlug(service.id, "ta");
          const expectedPath = `/சேவைகள்/${tamilId}`;
          if (decodedPath !== expectedPath) {
            window.history.replaceState(null, "", expectedPath + window.location.search + window.location.hash);
          }
        } else if (!isTamil && decodedPath.startsWith("/services/")) {
          const expectedPath = `/services/${service.id}`;
          if (decodedPath !== expectedPath) {
            window.history.replaceState(null, "", expectedPath + window.location.search + window.location.hash);
          }
        }
      } catch { }
    }
  }, [service, i18n.language]);

  // Lock body scroll when popup is open
  useEffect(() => {
    if (showPlanPopup) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [showPlanPopup]);

  const txt = (key) => {
    const val = t(key, { returnObjects: true });
    if (!val) return "";
    if (typeof val === "object" && val !== null) {
      return val[i18n.language] || val.en || Object.values(val)[0];
    }
    return typeof val === "string" && val !== key ? val : "";
  };

  const getServiceIcon = (iconName, className = "w-6 h-6") => {
    const iconMap = {
      code: <Code className={className} />,
      layers: <Layers className={className} />,
      layout: <Layout className={className} />,
      settings: <Settings className={className} />,
      shield: <ShieldCheck className={className} />,
      default: <Rocket className={className} />,
      smartphone: <Smartphone className={className} />,
      "shopping-cart": <ShoppingCart className={className} />,
      palette: <Palette className={className} />,
      refresh: <TrendingUp className={className} />
    };
    return iconMap[iconName] || iconMap.default;
  };

  // Missing Service Fallback
  if (!service) {
    return (
      <div className="min-h-screen flex flex-col justify-between bg-[#F3E8DC] dark:bg-[#031334] text-[#021C49] dark:text-[#FAF6F0] transition-colors duration-300 relative overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#D4B98C]/15 dark:bg-[#D4B98C]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-[#021C49]/10 dark:bg-[#021C49]/40 rounded-full blur-[100px] pointer-events-none" />

        <Navbar />

        <main className="flex-1 flex items-center justify-center px-4 py-24 sm:py-32 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl w-full text-center space-y-6"
          >
            {/* Themed unDraw Illustration */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="flex justify-center -my-2 sm:my-0"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-[#D4B98C]/20 dark:bg-[#D4B98C]/15 rounded-full blur-2xl -z-10 transform scale-75" />
                <NotFoundIllustration className="w-52 sm:w-60 md:w-64 h-auto drop-shadow-sm select-none mx-auto" />
              </div>
            </motion.div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#021C49] dark:text-[#FAF6F0]">
              {txt("services.detail.notFound")}
            </h1>

            <p className="text-[#021C49]/75 dark:text-[#FAF6F0]/75 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
              {txt("services.detail.notFoundDesc")}
            </p>

            <div className="pt-2">
              <Link
                href={i18n.language === "ta" ? "/சேவைகள்" : "/services"}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#021C49] text-[#F3E8DC] dark:bg-[#D4B98C] dark:text-[#021C49] hover:bg-[#031334] dark:hover:bg-[#B99A68] font-semibold text-sm transition-all shadow-md hover:shadow-lg active:scale-95"
              >
                <ArrowLeft size={16} />
                <span>{txt("services.detail.back")}</span>
              </Link>
            </div>
          </motion.div>
        </main>

        <Footer />
      </div>
    );
  }

  // Resolve service fields
  const title = service.title?.[i18n.language] || service.title?.en;
  const desc = service.description?.[i18n.language] || service.description?.en;
  const timeline = service.timeline?.[i18n.language] || service.timeline?.en;
  const features = service.features?.[i18n.language] || service.features?.en || [];
  const technologies = service.technologies?.[i18n.language] || service.technologies?.en || [];
  const isMaintenance = service.id === "maintenance";
  const shouldDisplayPrice = SHOW_ALL_PRICES || isMaintenance;
  const rawPrice = service.price?.[i18n.language] || service.price?.en;
  const priceDisplay = shouldDisplayPrice && rawPrice ? rawPrice : txt("services.ui.customScope");
  const priceLabel = shouldDisplayPrice ? txt("services.ui.startingAt") : txt("services.ui.estimate");

  // Maintenance pricing tiers
  const pricingTiers = isMaintenance ? service.pricing_tiers?.[i18n.language] || service.pricing_tiers?.en : null;

  // Curated related services (exclude current)
  const relatedServices = services.filter((s) => s.id !== service.id).slice(0, 3);
  const faqs = content?.services?.faqs?.items || [];

  const handleOpenProposalModal = (tier = null, planData = null) => {
    setSelectedTier(tier);
    setSelectedPlanDetails(planData);
    formStartTimeRef.current = Date.now();
    setFormData((prev) => ({
      ...prev,
      planType: tier,
      serviceId: service.id
    }));
    setErrors({});
    setTouched({});
    setError("");
    setShowPlanPopup(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    // Browser client rate-limit & cooldown check
    const clientLimit = checkClientRateLimit();
    if (!clientLimit.allowed) {
      if (clientLimit.isHourlyLimit) {
        setError(txt("contact.rateLimitHourly"));
      } else {
        setError(
          txt("contact.rateLimitWait").replace("{seconds}", String(clientLimit.remainingSeconds))
        );
      }
      return;
    }

    setTouched({
      name: true,
      email: true,
      phone: true,
      message: true,
    });

    const validation = validateContactForm(
      {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
      },
      i18n?.language
    );

    if (!validation.isValid) {
      setErrors(validation.errors);
      const fieldIdMap = {
        name: "service-proposal-name",
        email: "service-proposal-email",
        phone: "service-proposal-phone",
        message: "service-proposal-message",
      };
      const firstField = Object.keys(validation.errors)[0];
      const el = document.getElementById(fieldIdMap[firstField]);
      if (el) el.focus();
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone ? formData.phone.trim() : "",
          message: formData.message.trim(),
          plan: formData.planType || selectedTier || "",
          planType: formData.planType || selectedTier || "",
          service: title,
          serviceName: title,
          serviceId: service.id,
          honeypot: formData.honeypot || "",
          formStartTime: formStartTimeRef.current
        })
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success) {
        recordClientSubmission();
        formStartTimeRef.current = Date.now();
        setShowSuccess(true);
        setTimeout(() => {
          setShowSuccess(false);
          setShowPlanPopup(false);
          setFormData({
            name: "",
            email: "",
            phone: "",
            company: "",
            message: "",
            planType: "",
            serviceId: service.id,
            submitted: true
          });
          setErrors({});
          setTouched({});
        }, 2500);
      } else {
        setError(data.error || txt("services.form.error"));
      }
    } catch {
      setError(txt("services.form.error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="pt-20 md:pt-24 bg-[#F3E8DC] dark:bg-[#031334] text-[#021C49] dark:text-[#FAF6F0] min-h-screen">
        {/* =========================================
            BREADCRUMBS & TOP NAVIGATOR
            ========================================= */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">
          <nav aria-label={txt("nav.breadcrumb")} className="flex items-center gap-2 text-xs sm:text-sm text-[#021C49]/60 dark:text-[#FAF6F0]/60">
            <Link href="/" className="hover:text-[#021C49] dark:hover:text-[#D4B98C] transition-colors">
              {txt("nav.home")}
            </Link>
            <ChevronRight size={14} className="text-[#D4B98C]/70" />
            <Link href={i18n.language === "ta" ? "/சேவைகள்" : "/services"} className="hover:text-[#021C49] dark:hover:text-[#D4B98C] transition-colors">
              {txt("services.title")}
            </Link>
            <ChevronRight size={14} className="text-[#D4B98C]/70" />
            <span className="text-[#021C49] dark:text-[#FAF6F0] font-semibold truncate max-w-[200px] sm:max-w-none">
              {title}
            </span>
          </nav>
        </div>

        {/* =========================================
            EXECUTIVE HERO: Split Layout
            ========================================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14 border-b border-[#021C49]/10 dark:border-[#D4B98C]/15">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Value Proposition & Details */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#021C49]/5 dark:bg-[#D4B98C]/10 border border-[#021C49]/15 dark:border-[#D4B98C]/30 text-[#021C49] dark:text-[#D4B98C] text-xs font-semibold uppercase tracking-wider mb-5">
                <Cpu size={14} className="text-[#B99A68] dark:text-[#D4B98C]" />
                <span>{txt("services.detail.premiumService")}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#021C49] dark:text-[#FAF6F0] tracking-tight mb-6 leading-tight">
                {title}
              </h1>

              <p className="text-base sm:text-lg text-[#021C49]/80 dark:text-[#FAF6F0]/80 leading-relaxed mb-8">
                {desc}
              </p>

              {/* Stat Badges Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 mb-8">
                {timeline && (
                  <div className="p-4 rounded-2xl bg-[#FAF6F0] dark:bg-[#021C49] border border-[#021C49]/10 dark:border-[#D4B98C]/20 shadow-xs">
                    <div className="flex items-center gap-1.5 text-xs text-[#021C49]/60 dark:text-[#FAF6F0]/60 mb-1">
                      <Clock size={14} className="text-[#B99A68] dark:text-[#D4B98C]" />
                      <span>{txt("services.detail.deliveryTime")}</span>
                    </div>
                    <div className="text-sm sm:text-base font-bold text-[#021C49] dark:text-[#FAF6F0]">
                      {timeline}
                    </div>
                  </div>
                )}

                <div className="p-4 rounded-2xl bg-[#FAF6F0] dark:bg-[#021C49] border border-[#021C49]/10 dark:border-[#D4B98C]/20 shadow-xs">
                  <div className="flex items-center gap-1.5 text-xs text-[#021C49]/60 dark:text-[#FAF6F0]/60 mb-1">
                    <ShieldCheck size={14} className="text-emerald-600 dark:text-emerald-400" />
                    <span>{txt("services.detail.quality")}</span>
                  </div>
                  <div className="text-sm sm:text-base font-bold text-[#021C49] dark:text-[#FAF6F0]">
                    100% {txt("services.detail.satisfaction")}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF6F0] dark:bg-[#021C49] border border-[#021C49]/10 dark:border-[#D4B98C]/20 shadow-xs col-span-2 sm:col-span-1">
                  <div className="flex items-center gap-1.5 text-xs text-[#021C49]/60 dark:text-[#FAF6F0]/60 mb-1">
                    <CheckCircle size={14} className="text-[#B99A68] dark:text-[#D4B98C]" />
                    <span>{txt("services.detail.codeOwnership")}</span>
                  </div>
                  <div className="text-sm sm:text-base font-bold text-[#021C49] dark:text-[#FAF6F0]">
                    100% IP Transfer
                  </div>
                </div>
              </div>

              {/* Technologies Applied */}
              {technologies.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#021C49]/60 dark:text-[#FAF6F0]/60 mb-3">
                    {txt("services.detail.primaryTech")}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF6F0] dark:bg-[#021C49] border border-[#021C49]/10 dark:border-[#D4B98C]/20 text-[#021C49] dark:text-[#FAF6F0] text-xs font-medium shadow-xs"
                      >
                        <Cpu size={12} className="text-[#B99A68] dark:text-[#D4B98C]" />
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Sticky Executive Proposal Card */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="rounded-[2rem] p-7 sm:p-9 bg-[#FAF6F0] dark:bg-[#021C49] border border-[#021C49]/15 dark:border-[#D4B98C]/25 shadow-xl relative overflow-hidden">
                {/* Header Price / Scope Box */}
                <div className="mb-6 pb-6 border-b border-[#021C49]/10 dark:border-[#D4B98C]/15">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#B99A68] dark:text-[#D4B98C] mb-1.5">
                    {priceLabel}
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#021C49] dark:text-[#FAF6F0] leading-tight">
                    {priceDisplay}
                  </div>
                  {!shouldDisplayPrice && (
                    <p className="text-xs text-[#021C49]/70 dark:text-[#FAF6F0]/70 mt-1.5 leading-relaxed">
                      {txt("services.detail.customScopeDesc")}
                    </p>
                  )}
                </div>

                {/* Core Deliverables Checklist */}
                <div className="mb-7">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#021C49] dark:text-[#FAF6F0] mb-3.5">
                    {txt("services.detail.whatYouGet")}
                  </h4>
                  <ul className="space-y-3">
                    {features.slice(0, 5).map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#021C49]/80 dark:text-[#FAF6F0]/80 leading-relaxed">
                        <CheckCircle size={15} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Main Action Button */}
                <button
                  onClick={() => handleOpenProposalModal()}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#021C49] hover:bg-[#031334] text-[#F3E8DC] dark:bg-[#D4B98C] dark:hover:bg-[#B99A68] dark:text-[#021C49] font-semibold shadow-md shadow-[#021C49]/15 dark:shadow-[#D4B98C]/10 hover:scale-[1.01] active:scale-[0.99] transition-all text-sm sm:text-base mb-3.5 cursor-pointer"
                >
                  <Mail size={16} />
                  <span>{txt("services.detail.requestProposal")}</span>
                </button>

                {/* Secondary Fast Action: Direct Email / Contact */}
                <div className="flex items-center justify-between text-xs text-[#021C49]/60 dark:text-[#FAF6F0]/60 pt-3 border-t border-[#021C49]/10 dark:border-[#D4B98C]/15">
                  <span className="flex items-center gap-1">
                    <Clock size={12} className="text-[#B99A68] dark:text-[#D4B98C]" />
                    <span>{txt("services.detail.response24h")}</span>
                  </span>
                  <Link
                    href="/contact"
                    className="font-semibold text-[#021C49] dark:text-[#D4B98C] hover:underline"
                  >
                    {contactEmail}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================
            COMPREHENSIVE SPECIFICATIONS: Features & Architecture
            ========================================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-22">
          <div className="mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#021C49] dark:text-[#FAF6F0] mb-3">
              {txt("services.detail.fullScopeTitle")}
            </h2>
            <p className="text-sm sm:text-base text-[#021C49]/70 dark:text-[#FAF6F0]/70 max-w-2xl leading-relaxed">
              {txt("services.detail.fullScopeDesc")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#FAF6F0] dark:bg-[#021C49] border border-[#021C49]/10 dark:border-[#D4B98C]/20 shadow-xs flex items-start gap-3.5 hover:border-[#D4B98C]/40 transition-colors"
              >
                <div className="w-8 h-8 rounded-xl bg-[#021C49]/5 dark:bg-white/5 text-[#021C49] dark:text-[#D4B98C] flex items-center justify-center flex-shrink-0 mt-0.5 border border-[#021C49]/10 dark:border-[#D4B98C]/20">
                  <Check size={16} />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#021C49] dark:text-[#FAF6F0] mb-1.5 leading-snug">
                    {item}
                  </h3>
                  <p className="text-xs text-[#021C49]/65 dark:text-[#FAF6F0]/65 leading-relaxed">
                    {txt("services.detail.featureQualityDesc")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================
            TIERED PRICING: ONLY FOR MAINTENANCE
            ========================================= */}
        {isMaintenance && pricingTiers && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-[#021C49]/10 dark:border-[#D4B98C]/15">
            <div className="text-center mb-12 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#021C49]/5 dark:bg-[#D4B98C]/10 text-[#021C49] dark:text-[#D4B98C] border border-[#021C49]/15 dark:border-[#D4B98C]/30 text-xs font-semibold uppercase tracking-wider mb-3">
                <Settings size={13} />
                <span>{txt("services.detail.retainerTiers")}</span>
              </div>
              <h2 className="text-3xl font-extrabold text-[#021C49] dark:text-[#FAF6F0] mb-3">
                {txt("services.detail.choosePlan")}
              </h2>
              <p className="text-sm sm:text-base text-[#021C49]/70 dark:text-[#FAF6F0]/70">
                {txt("services.detail.retainerDesc")}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Object.entries(pricingTiers).map(([tierKey, tierData]) => (
                <div
                  key={tierKey}
                  className={`rounded-3xl p-7 sm:p-8 border flex flex-col justify-between ${tierKey === "standard" || tierKey === "growth"
                    ? "bg-[#FAF6F0] dark:bg-[#021C49] border-[#D4B98C] shadow-lg ring-1 ring-[#D4B98C]/40"
                    : "bg-[#FAF6F0] dark:bg-[#021C49] border-[#021C49]/10 dark:border-[#D4B98C]/20 shadow-xs"
                    }`}
                >
                  <div>
                    <h3 className="text-xl font-bold text-[#021C49] dark:text-[#FAF6F0] mb-2 capitalize">
                      {tierData.name || tierKey}
                    </h3>
                    <div className="text-3xl font-extrabold text-[#021C49] dark:text-[#FAF6F0] mb-6">
                      {tierData.price}
                    </div>
                    <ul className="space-y-3 mb-8">
                      {tierData.features?.map((f, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#021C49]/80 dark:text-[#FAF6F0]/80">
                          <CheckCircle size={15} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => handleOpenProposalModal(tierKey, tierData)}
                    className="w-full py-3 px-5 rounded-xl font-semibold text-sm bg-[#021C49] hover:bg-[#031334] text-[#F3E8DC] dark:bg-[#D4B98C] dark:hover:bg-[#B99A68] dark:text-[#021C49] shadow-xs transition-all cursor-pointer"
                  >
                    {tierData.choose || txt("services.detail.choosePlanBtn")}
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* =========================================
            CLIENT FAQ ACCORDION
            ========================================= */}
        {faqs.length > 0 && (
          <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-[#021C49]/10 dark:border-[#D4B98C]/15">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#021C49] dark:text-[#FAF6F0] mb-2">
                {txt("services.detail.faqTitle")}
              </h2>
              <p className="text-sm text-[#021C49]/70 dark:text-[#FAF6F0]/70">
                {txt("services.detail.faqSubtitle")}
              </p>
            </div>

            <div className="space-y-3.5">
              {faqs.map((faq, fIdx) => {
                const isOpen = openFaqIndex === fIdx;
                return (
                  <div
                    key={fIdx}
                    className="rounded-2xl border border-[#021C49]/10 dark:border-[#D4B98C]/20 bg-[#FAF6F0] dark:bg-[#021C49] overflow-hidden shadow-xs"
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : fIdx)}
                      className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-bold text-[#021C49] dark:text-[#FAF6F0] text-base hover:text-[#B99A68] dark:hover:text-[#D4B98C] transition-colors cursor-pointer"
                    >
                      <span>{faq.question?.[i18n.language] || faq.question?.en}</span>
                      <ChevronDown
                        size={18}
                        className={`text-[#B99A68] dark:text-[#D4B98C] flex-shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""
                          }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-[#021C49]/80 dark:text-[#FAF6F0]/80 leading-relaxed border-t border-[#021C49]/10 dark:border-[#D4B98C]/15 pt-3.5">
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
            RELATED SERVICES (Curated, No Truncation)
            ========================================= */}
        {relatedServices.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 border-t border-[#021C49]/10 dark:border-[#D4B98C]/15">
            <div className="text-center mb-12">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#021C49] dark:text-[#FAF6F0] mb-2">
                {txt("services.detail.explore")}
              </h3>
              <p className="text-sm text-[#021C49]/70 dark:text-[#FAF6F0]/70">
                {txt("services.detail.exploreDesc")}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((rel, idx) => {
                const relTitle = rel.title?.[i18n.language] || rel.title?.en;
                const relDesc = rel.description?.[i18n.language] || rel.description?.en;
                const relHref = i18n.language === "ta" ? `/சேவைகள்/${getServiceSlug(rel.id, "ta")}` : `/services/${rel.id}`;
                const relIsMaintenance = rel.id === "maintenance";
                const relPrice = (SHOW_ALL_PRICES || relIsMaintenance) && rel.price?.[i18n.language]
                  ? rel.price[i18n.language]
                  : txt("services.ui.customScope");

                return (
                  <div
                    key={idx}
                    className="p-7 rounded-3xl bg-[#FAF6F0] dark:bg-[#021C49] border border-[#021C49]/10 dark:border-[#D4B98C]/20 shadow-xs flex flex-col justify-between hover:shadow-md hover:border-[#D4B98C]/40 transition-all"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-[#021C49]/5 dark:bg-white/5 text-[#021C49] dark:text-[#D4B98C] flex items-center justify-center mb-5 border border-[#021C49]/10 dark:border-[#D4B98C]/20">
                        {getServiceIcon(rel.icon, "w-6 h-6")}
                      </div>
                      <h4 className="text-lg font-bold text-[#021C49] dark:text-[#FAF6F0] mb-2">
                        <Link href={relHref} className="hover:text-[#B99A68] dark:hover:text-[#D4B98C] transition-colors">
                          {relTitle}
                        </Link>
                      </h4>
                      <p className="text-xs sm:text-sm text-[#021C49]/70 dark:text-[#FAF6F0]/70 leading-relaxed mb-6">
                        {relDesc}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#021C49]/10 dark:border-[#D4B98C]/15 flex items-center justify-between">
                      <span className="text-xs font-bold text-[#021C49] dark:text-[#FAF6F0]">
                        {relPrice}
                      </span>
                      <Link
                        href={relHref}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#021C49] dark:text-[#D4B98C] hover:underline"
                      >
                        <span>{txt("services.detail.learnMore")}</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>

      {/* =========================================
          CONSULTATION & PROPOSAL MODAL
          ========================================= */}
      <AnimatePresence>
        {showPlanPopup && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#031334]/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              ref={popupRef}
              className="bg-[#FAF6F0] dark:bg-[#021C49] rounded-[2rem] border border-[#021C49]/15 dark:border-[#D4B98C]/30 max-w-lg w-full p-7 sm:p-9 shadow-2xl relative"
            >
              <button
                onClick={() => setShowPlanPopup(false)}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#021C49]/5 dark:bg-[#031334] flex items-center justify-center text-[#021C49]/70 dark:text-[#FAF6F0]/70 hover:text-[#021C49] dark:hover:text-[#FAF6F0] transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>

              <div className="mb-6">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#021C49]/5 dark:bg-[#D4B98C]/10 border border-[#021C49]/10 dark:border-[#D4B98C]/20 text-[#021C49] dark:text-[#D4B98C] text-xs font-semibold mb-2">
                  <Briefcase size={12} />
                  <span>{title}</span>
                </div>
                <h3 className="text-2xl font-bold text-[#021C49] dark:text-[#FAF6F0]">
                  {txt("services.detail.requestProposal")}
                </h3>
                <p className="text-xs sm:text-sm text-[#021C49]/70 dark:text-[#FAF6F0]/70 mt-1">
                  {txt("services.detail.modalSubtitle")}
                </p>
              </div>

              {showSuccess ? (
                <div className="py-8 text-center">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-4 border border-emerald-500/20">
                    <CheckCircle size={32} />
                  </div>
                  <h4 className="text-lg font-bold text-[#021C49] dark:text-[#FAF6F0] mb-1">
                    {txt("services.form.sent")}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#021C49]/70 dark:text-[#FAF6F0]/70">
                    {txt("services.form.success")}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} noValidate className="space-y-4">
                  <input
                    type="text"
                    name="_hp"
                    tabIndex={-1}
                    autoComplete="off"
                    style={{ display: "none" }}
                    value={formData.honeypot || ""}
                    onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                  />
                  {error && (
                    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs font-medium">
                      {error}
                    </div>
                  )}

                  <div>
                    <label htmlFor="service-proposal-name" className="block text-xs font-semibold text-[#021C49] dark:text-[#FAF6F0] mb-1.5">
                      {txt("services.form.name")} <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="service-proposal-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      onBlur={() => handleBlur("name")}
                      placeholder={txt("services.form.placeholders.name") || txt("services.form.name")}
                      maxLength={80}
                      aria-invalid={Boolean(touched.name && errors.name)}
                      aria-describedby={touched.name && errors.name ? "service-proposal-name-error" : undefined}
                      className={`w-full px-4 py-2.5 rounded-xl border ${
                        touched.name && errors.name
                          ? "border-red-500 focus:ring-red-500/20 focus:border-red-500"
                          : "border-[#021C49]/15 dark:border-[#D4B98C]/25 focus:ring-[#D4B98C]/40 focus:border-[#D4B98C]"
                      } bg-white dark:bg-[#031334] text-[#021C49] dark:text-[#FAF6F0] placeholder:text-[#021C49]/40 dark:placeholder:text-[#FAF6F0]/40 text-sm focus:outline-none focus:ring-2`}
                    />
                    {touched.name && errors.name && (
                      <p id="service-proposal-name-error" role="alert" className="text-xs text-red-600 dark:text-red-400 mt-1.5 flex items-center gap-1.5 font-medium">
                        <AlertCircle size={13} className="shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="service-proposal-email" className="block text-xs font-semibold text-[#021C49] dark:text-[#FAF6F0] mb-1.5">
                        {txt("services.form.email")} <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="service-proposal-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        onBlur={() => handleBlur("email")}
                        placeholder={txt("services.form.placeholders.email")}
                        maxLength={120}
                        aria-invalid={Boolean(touched.email && errors.email)}
                        aria-describedby={touched.email && errors.email ? "service-proposal-email-error" : undefined}
                        className={`w-full px-4 py-2.5 rounded-xl border ${
                          touched.email && errors.email
                            ? "border-red-500 focus:ring-red-500/20 focus:border-red-500"
                            : "border-[#021C49]/15 dark:border-[#D4B98C]/25 focus:ring-[#D4B98C]/40 focus:border-[#D4B98C]"
                        } bg-white dark:bg-[#031334] text-[#021C49] dark:text-[#FAF6F0] placeholder:text-[#021C49]/40 dark:placeholder:text-[#FAF6F0]/40 text-sm focus:outline-none focus:ring-2`}
                      />
                      {touched.email && errors.email && (
                        <p id="service-proposal-email-error" role="alert" className="text-xs text-red-600 dark:text-red-400 mt-1.5 flex items-center gap-1.5 font-medium">
                          <AlertCircle size={13} className="shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="service-proposal-phone" className="block text-xs font-semibold text-[#021C49] dark:text-[#FAF6F0] mb-1.5">
                        {txt("services.form.phone")}
                      </label>
                      <input
                        id="service-proposal-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        onBlur={() => handleBlur("phone")}
                        placeholder={txt("services.form.placeholders.phone")}
                        maxLength={25}
                        aria-invalid={Boolean(touched.phone && errors.phone)}
                        aria-describedby={touched.phone && errors.phone ? "service-proposal-phone-error" : undefined}
                        className={`w-full px-4 py-2.5 rounded-xl border ${
                          touched.phone && errors.phone
                            ? "border-red-500 focus:ring-red-500/20 focus:border-red-500"
                            : "border-[#021C49]/15 dark:border-[#D4B98C]/25 focus:ring-[#D4B98C]/40 focus:border-[#D4B98C]"
                        } bg-white dark:bg-[#031334] text-[#021C49] dark:text-[#FAF6F0] placeholder:text-[#021C49]/40 dark:placeholder:text-[#FAF6F0]/40 text-sm focus:outline-none focus:ring-2`}
                      />
                      {touched.phone && errors.phone && (
                        <p id="service-proposal-phone-error" role="alert" className="text-xs text-red-600 dark:text-red-400 mt-1.5 flex items-center gap-1.5 font-medium">
                          <AlertCircle size={13} className="shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service-proposal-message" className="block text-xs font-semibold text-[#021C49] dark:text-[#FAF6F0] mb-1.5">
                      {txt("services.form.message")} <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="service-proposal-message"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      onBlur={() => handleBlur("message")}
                      placeholder={txt("services.form.placeholders.message") || txt("services.form.message")}
                      maxLength={3000}
                      aria-invalid={Boolean(touched.message && errors.message)}
                      aria-describedby={touched.message && errors.message ? "service-proposal-message-error" : undefined}
                      className={`w-full px-4 py-2.5 rounded-xl border ${
                        touched.message && errors.message
                          ? "border-red-500 focus:ring-red-500/20 focus:border-red-500"
                          : "border-[#021C49]/15 dark:border-[#D4B98C]/25 focus:ring-[#D4B98C]/40 focus:border-[#D4B98C]"
                      } bg-white dark:bg-[#031334] text-[#021C49] dark:text-[#FAF6F0] placeholder:text-[#021C49]/40 dark:placeholder:text-[#FAF6F0]/40 text-sm focus:outline-none focus:ring-2 resize-none`}
                    />
                    {touched.message && errors.message && (
                      <p id="service-proposal-message-error" role="alert" className="text-xs text-red-600 dark:text-red-400 mt-1.5 flex items-center gap-1.5 font-medium">
                        <AlertCircle size={13} className="shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#021C49] hover:bg-[#031334] text-[#F3E8DC] dark:bg-[#D4B98C] dark:hover:bg-[#B99A68] dark:text-[#021C49] font-semibold text-sm shadow-sm transition-all disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <Loader size={18} className="animate-spin" />
                    ) : (
                      <>
                        <Send size={16} />
                        <span>{txt("services.form.send")}</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
