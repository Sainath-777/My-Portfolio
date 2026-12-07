"use client";

import useT from "../i18n/useT";
import { contactEmail } from "../lib/contact";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import {
  Mail,
  MapPin,
  Github,
  Linkedin,
  Twitter,
  Home,
  FolderKanban,
  Briefcase,
  MessageSquare,
  Sparkles,
  Code2,
  GraduationCap,
  Trophy,
  Wrench,
  Clock
} from "lucide-react";
import FooterClock from "./FooterClock";

export default function Footer() {
  const txt = useT();
  const { i18n } = useTranslation();

  const isTamil = i18n.language === "ta";

  const quickLinks = [
    { label: txt("nav.home"), to: "/", icon: Home },
    { label: txt("nav.about"), to: "/#about", icon: Sparkles },
    { label: txt("nav.projects"), to: isTamil ? "/திட்டங்கள்" : "/projects", icon: FolderKanban },
    { label: txt("nav.skills"), to: "/#skills", icon: Code2 },
    { label: txt("nav.experience"), to: "/#experience", icon: Briefcase },
    { label: txt("nav.education"), to: "/#education", icon: GraduationCap },
    { label: txt("nav.contact"), to: isTamil ? "/தொடர்பு" : "/contact", icon: MessageSquare },
  ];

  const socialLinks = [
    {
      icon: <Github size={18} aria-hidden="true" />,
      label: txt("contact.github") || "GitHub",
      href: txt("contact.githubLink"),
      isExternal: true,
    },
    {
      icon: <Linkedin size={18} aria-hidden="true" />,
      label: txt("contact.linkedin") || "LinkedIn",
      href: txt("contact.linkedinLink"),
      isExternal: true,
    },
    {
      icon: <Mail size={18} aria-hidden="true" />,
      label: "Contact",
      href: "/contact",
      isExternal: false,
    },
  ];

  const contactInfo = [
    {
      icon: <Mail size={16} aria-hidden="true" />,
      text: contactEmail,
      href: "/contact",
      isExternal: false,
    },
    {
      icon: <MapPin size={16} aria-hidden="true" />,
      text: txt("contact.address"),
    },
  ];

  return (
    <footer className="relative border-t border-[#021C49]/10 dark:border-[#D4B98C]/20 bg-white/60 dark:bg-[#031334]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-8 sm:pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">

          {/* Brand & Tagline (5 cols) */}
          <div className="md:col-span-5 space-y-5">
            <Link
              href="/"
              aria-label={txt("site.title")}
              className="inline-block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A68] rounded-lg"
            >
              <h2
                className={`font-bold tracking-tight text-[#021C49] dark:text-[#FAF6F0] group-hover:text-[#B99A68] dark:group-hover:text-[#D4B98C] transition-colors ${
                  isTamil
                    ? "text-2xl sm:text-3xl lg:text-4xl tamil-text leading-tight"
                    : "text-2xl sm:text-3xl english-text"
                }`}
              >
                {txt("site.title")}
              </h2>
            </Link>

            <p
              className={`text-[#021C49]/80 dark:text-[#FAF6F0]/80 leading-relaxed max-w-sm ${
                isTamil ? "text-sm sm:text-base tamil-text" : "text-xs sm:text-sm"
              }`}
            >
              {txt("footer.tagline")}
            </p>

            {/* Live Location & Local Time */}
            <div className="inline-flex flex-wrap items-center gap-2.5 sm:gap-3 px-3.5 py-2 rounded-2xl bg-white/80 dark:bg-[#021C49]/80 border border-[#021C49]/15 dark:border-[#D4B98C]/30 text-[#021C49] dark:text-[#FAF6F0] shadow-sm">
              <span className="relative flex h-2 w-2 flex-shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4B98C] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4B98C]" />
              </span>
              <span className={isTamil ? "text-xs sm:text-sm tamil-text font-medium" : "text-xs font-medium"}>
                {txt("footer.location")}
              </span>
              <FooterClock />
            </div>

            {/* Social Icons (Accessible 44px hit targets) */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target={social.isExternal ? "_blank" : undefined}
                  rel={social.isExternal ? "noopener noreferrer" : undefined}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-[#021C49]/5 dark:bg-[#FAF6F0]/5 text-[#021C49] dark:text-[#FAF6F0] hover:text-[#B99A68] dark:hover:text-[#D4B98C] hover:bg-[#021C49]/10 dark:hover:bg-[#FAF6F0]/10 border border-[#021C49]/10 dark:border-[#D4B98C]/20 transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A68]"
                  aria-label={social.label}
                  title={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation (4 cols - organized 2-column list) */}
          <div className="md:col-span-4 space-y-4">
            <h3
              className={`font-bold text-[#021C49]/70 dark:text-[#D4B98C] ${
                isTamil ? "text-sm sm:text-base tamil-text" : "text-xs uppercase tracking-wider"
              }`}
            >
              {txt("footer.quickLinks")}
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 sm:gap-y-3">
              {quickLinks.map((link, idx) => {
                const IconComponent = link.icon;
                return (
                  <li key={idx}>
                    <Link
                      href={link.to}
                      aria-label={
                        link.to.startsWith("/#")
                          ? `${link.label} ${isTamil ? "பகுதி" : "section"}`
                          : link.to !== "/"
                          ? `${link.label} ${isTamil ? "பக்கம்" : "page"}`
                          : link.label
                      }
                      className={`inline-flex items-center gap-2 text-[#021C49]/80 dark:text-[#FAF6F0]/85 hover:text-[#B99A68] dark:hover:text-[#D4B98C] transition-colors py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A68] rounded ${
                        isTamil ? "text-sm sm:text-base tamil-text" : "text-xs sm:text-sm"
                      }`}
                    >
                      <IconComponent size={14} className="text-[#021C49]/60 dark:text-[#FAF6F0]/60 flex-shrink-0" aria-hidden="true" />
                      <span className="truncate">{link.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact Details (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h3
              className={`font-bold text-[#021C49]/70 dark:text-[#D4B98C] ${
                isTamil ? "text-sm sm:text-base tamil-text" : "text-xs uppercase tracking-wider"
              }`}
            >
              {txt("footer.contact")}
            </h3>
            <div className="space-y-3">
              {contactInfo.map((info, idx) => (
                <div
                  key={idx}
                  className={`flex items-start gap-2.5 text-[#021C49]/80 dark:text-[#FAF6F0]/85 ${
                    isTamil ? "text-sm sm:text-[15px] tamil-text leading-snug" : "text-xs sm:text-sm"
                  }`}
                >
                  <div className="mt-0.5 text-[#021C49]/60 dark:text-[#FAF6F0]/60 flex-shrink-0">
                    {info.icon}
                  </div>
                  {info.href ? (
                    <a
                      href={info.href}
                      target={info.isExternal ? "_blank" : undefined}
                      rel={info.isExternal ? "noopener noreferrer" : undefined}
                      className="hover:text-[#B99A68] dark:hover:text-[#D4B98C] transition-colors break-words focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A68] rounded"
                    >
                      {info.text}
                    </a>
                  ) : (
                    <span className="break-words">{info.text}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Bar: Centered copyright, leaving room for floating sticky ScrollToTop */}
        <div
          className={`mt-10 sm:mt-12 pt-6 border-t border-[#021C49]/10 dark:border-[#D4B98C]/20 flex flex-col items-center justify-center text-center gap-1.5 text-[#021C49]/80 dark:text-[#FAF6F0]/85 ${
            isTamil ? "text-xs sm:text-sm tamil-text" : "text-xs"
          }`}
        >
          <p>
            © {new Date().getFullYear()} {txt("site.title")}. {txt("footer.allRightsReserved")}
          </p>
          <p className="text-[#021C49]/75 dark:text-[#FAF6F0]/80 text-[11px] sm:text-xs">
            {txt("footer.copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}
