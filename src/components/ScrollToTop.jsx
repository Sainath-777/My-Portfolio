"use client";

import { useEffect, useState, useRef } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { getCanonicalPath } from "../lib/slugs";
import useT from "../i18n/useT";

export default function ScrollToTop() {
  const txt = useT();
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const prevCanonicalRef = useRef(getCanonicalPath(pathname));

  // Scroll to top ONLY on genuine route change (not on language alias switch of same page)
  useEffect(() => {
    const currentCanonical = getCanonicalPath(pathname);
    if (prevCanonicalRef.current !== currentCanonical) {
      prevCanonicalRef.current = currentCanonical;
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }, [pathname]);

  // Track scroll position to show/hide sticky floating button
  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 450);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ scale: 1.12, y: -4 }}
          whileTap={{ scale: 0.92 }}
          transition={{ duration: 0.25 }}
          className="hidden fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 w-12 h-12 rounded-full bg-[#021C49] hover:bg-[#031334] text-[#F3E8DC] dark:bg-[#D4B98C] dark:hover:bg-[#B99A68] dark:text-[#021C49] shadow-lg ring-4 ring-[#021C49]/15 dark:ring-[#D4B98C]/25 lg:flex items-center justify-center group cursor-pointer transition-all"
          aria-label={txt("footer.backToTop")}
        >
          <ArrowUp size={20} className="text-[#F3E8DC] dark:text-[#021C49] group-hover:-translate-y-1 transition-transform stroke-[2.5]" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}