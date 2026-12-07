"use client";

import { useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { usePathname } from "next/navigation";
import content from "../i18n/content.json";
import { profile } from "../lib/profile";
import { toEnglishProjectSlug, toEnglishServiceSlug } from "../lib/slugs";

export default function useLanguageFonts() {
  const { i18n } = useTranslation();
  const pathname = usePathname();

  const syncTitleAndFonts = useCallback((currentLang) => {
    if (typeof document === "undefined") return;

    const lang = currentLang === "ta" ? "ta" : "en";

    // 1. Manage body CSS classes for language fonts
    document.body.classList.remove("tamil-text", "english-text");
    if (lang === "ta") {
      document.body.classList.add("tamil-text");
    } else {
      document.body.classList.add("english-text");
    }
    document.documentElement.lang = lang;

    // 2. Reactively synchronize document.title to active language & specific project/service
    try {
      let pageTitle = "";
      let decodedPath = pathname || "/";
      try {
        decodedPath = decodeURIComponent(pathname);
      } catch { }

      if (decodedPath === "/" || decodedPath === "") {
        pageTitle = content?.seo?.home?.title?.[lang];
      } else if (decodedPath === "/projects" || decodedPath === "/திட்டங்கள்") {
        pageTitle = content?.seo?.projects?.title?.[lang];
      } else if (decodedPath === "/services" || decodedPath === "/சேவைகள்") {
        pageTitle = content?.seo?.services?.title?.[lang];
      } else if (decodedPath === "/contact" || decodedPath === "/தொடர்பு") {
        pageTitle = content?.seo?.contact?.title?.[lang];
      } else if (decodedPath.startsWith("/projects/") || decodedPath.startsWith("/திட்டங்கள்/")) {
        const rawSlug = decodedPath.startsWith("/projects/")
          ? decodedPath.slice("/projects/".length)
          : decodedPath.slice("/திட்டங்கள்/".length);
        const canonical = toEnglishProjectSlug(rawSlug);
        const proj = content?.projects?.list?.find((p) => p.slug === canonical || p.id === canonical);
        const projTitle = proj?.title?.[lang] || proj?.title?.en || proj?.title;
        pageTitle = `${projTitle || "Project"} | ${profile.name}`;
      } else if (decodedPath.startsWith("/services/") || decodedPath.startsWith("/சேவைகள்/")) {
        const rawId = decodedPath.startsWith("/services/")
          ? decodedPath.slice("/services/".length)
          : decodedPath.slice("/சேவைகள்/".length);
        const canonical = toEnglishServiceSlug(rawId);
        const serv = content?.services?.list?.find((s) => s.id === canonical || s.id === rawId);
        const servTitle = serv?.title?.[lang] || serv?.title?.en || serv?.title;
        pageTitle = `${servTitle || "Service"} | ${profile.name}`;
      }

      if (!pageTitle) {
        pageTitle =
          lang === "ta"
            ? (content?.seo?.home?.title?.ta)
            : (content?.seo?.home?.title?.en);
      }

      document.title = pageTitle;
    } catch {
      document.title = `${profile.name} | Portfolio`;
    }
  }, [pathname]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Initial sync with preference from localStorage or i18n
    const initialLang = localStorage.getItem("lang") || i18n.language || "en";
    syncTitleAndFonts(initialLang);

    // Subscribe to language change events from anywhere in the app
    const onLangChange = (newLang) => {
      syncTitleAndFonts(newLang);
    };

    i18n.on("languageChanged", onLangChange);
    return () => {
      i18n.off("languageChanged", onLangChange);
    };
  }, [i18n, syncTitleAndFonts]);
}
