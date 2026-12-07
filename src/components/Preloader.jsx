"use client";

import React, { useEffect, useRef, useCallback, useState } from "react";
import gsap from "gsap";
import "../i18n/i18n";
import useT from "../i18n/useT";
import { usePreload } from "../context/PreloadContext";

export default function Preloader() {
  const { isLoading, finishLoading } = usePreload();
  const containerRef = useRef(null);
  const svgContainerRef = useRef(null);
  const timelineRef = useRef(null);
  const t = useT();

  const [svgReady, setSvgReady] = useState(false);

  // Read text from content.json — bilingual
  const line1 = t("loader.name");
  const line2 = t("loader.role");
  const welcomeLine = t("loader.welcome");
  const isTamil = Boolean(t.isTamil);

  // Split into words (matching reference Anna Univ preloader) so whole words blur/fade in intact
  const line1Words = line1.trim().split(/\s+/);
  const line2Words = line2.trim().split(/\s+/);
  const welcomeWords = welcomeLine.trim().split(/\s+/);

  const dismiss = useCallback(() => {
    if (timelineRef.current) {
      timelineRef.current.kill();
    }
    finishLoading();
  }, [finishLoading]);

  // If user explicitly configured prefers-reduced-motion in OS, respect accessibility preference
  useEffect(() => {
    try {
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) {
        dismiss();
      }
    } catch (_) {}
  }, [dismiss]);

  // Lock body scroll while preloader is active
  useEffect(() => {
    if (!isLoading) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isLoading]);

  // Fetch SVG vector logo and prepare pure stroke paths
  useEffect(() => {
    let isMounted = true;

    fetch("/logos/am_logo_vector.svg")
      .then((res) => {
        if (!res.ok) throw new Error(`SVG fetch failed: ${res.status}`);
        return res.text();
      })
      .then((svgText) => {
        if (!isMounted || !svgContainerRef.current) return;

        svgContainerRef.current.innerHTML = svgText;

        const svgEl = svgContainerRef.current.querySelector("svg");
        if (!svgEl) return;

        // ViewBox setup
        svgEl.setAttribute("viewBox", "0 0 1239 1593");
        svgEl.setAttribute("width", "100%");
        svgEl.setAttribute("height", "100%");
        svgEl.setAttribute("preserveAspectRatio", "xMidYMid meet");
        svgEl.style.overflow = "visible";

        // Remove any white background rectangles from vectorizer
        const shapes = svgEl.querySelectorAll("path, polygon, polyline, circle, ellipse, rect");
        shapes.forEach((shape) => {
          const fill = (shape.getAttribute("fill") || "").toLowerCase();
          const styleAttr = (shape.getAttribute("style") || "").toLowerCase();
          const isBackground =
            fill === "#ffffff" ||
            fill === "white" ||
            fill === "#eeeef2" ||
            styleAttr.includes("fill:#ffffff") ||
            styleAttr.includes("fill:white");
          if (isBackground) {
            shape.remove();
          }
        });

        // Configure pure line-draw styling on all paths (matching Anna Univ logo)
        const paths = svgEl.querySelectorAll("path");
        paths.forEach((path) => {
          path.removeAttribute("style");
          path.removeAttribute("fill");
          path.removeAttribute("stroke");
          path.classList.add("logo-path");

          // Pure crisp white wireframe stroke with non-scaling-stroke
          path.setAttribute("fill", "none");
          path.setAttribute("stroke", "#FAF6F0");
          path.setAttribute("stroke-width", "2");
          path.setAttribute("stroke-linecap", "round");
          path.setAttribute("stroke-linejoin", "round");
          path.setAttribute("vector-effect", "non-scaling-stroke");
          // Standardize pathLength to 100 to eliminate forced layout reflows (getTotalLength)
          path.setAttribute("pathLength", "100");
        });

        if (isMounted) {
          setSvgReady(true);
        }
      })
      .catch((err) => {
        console.warn("Preloader SVG fallback:", err.message);
        dismiss();
      });

    return () => {
      isMounted = false;
    };
  }, [dismiss]);

  // Orchestrate GSAP timeline once SVG paths are prepared in DOM
  useEffect(() => {
    if (!svgReady || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
      });
      timelineRef.current = tl;

      // 1. Initial setup of logo paths (pathLength="100" eliminates 290 synchronous getTotalLength reflows!)
      tl.set(".logo-path", {
        strokeDasharray: 100,
        strokeDashoffset: 100,
        visibility: "visible",
        opacity: 1,
      });

      // 2. Animate wireframe path drawing (cinematic & detailed: 2.4s)
      tl.to(".logo-path", {
        strokeDashoffset: 0,
        duration: 2.4,
        stagger: { each: 0.003, from: "start" },
        ease: "power2.inOut",
      });

      // 3. Animate text words with smooth blur + de-blur reveal (Anna Univ signature style)
      // Name
      tl.from(
        ".brand-word",
        {
          opacity: 0,
          y: 20,
          filter: "blur(10px)",
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
        },
        "-=1.6" // starts while the wireframe is drawing
      );

      // Role
      tl.from(
        ".slogan-word",
        {
          opacity: 0,
          y: 16,
          filter: "blur(8px)",
          duration: 0.65,
          stagger: 0.05,
          ease: "power3.out",
        },
        "-=1.1"
      );

      // Welcome message
      tl.from(
        ".welcome-word",
        {
          opacity: 0,
          y: 12,
          filter: "blur(6px)",
          duration: 0.6,
          stagger: 0.04,
          ease: "power3.out",
        },
        "-=0.7"
      );

      // 4. Bottom gold progress line scales smoothly across the full duration
      tl.to(
        ".preloader-progress",
        {
          scaleX: 1,
          duration: 2.8,
          ease: "linear",
        },
        0
      );

      // 5. Subtle breath pulse & appreciation hold
      tl.to(
        ".preloader-content",
        {
          scale: 1.02,
          opacity: 0.98,
          duration: 0.35,
          ease: "power2.inOut",
        },
        "+=0.15"
      );

      // 6. Exit transition: graceful scale-up and fade-out into the hero section
      tl.to(containerRef.current, {
        scale: 1.05,
        opacity: 0,
        duration: 0.5,
        ease: "power3.inOut",
        onComplete: () => {
          dismiss();
        },
      });
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [svgReady, dismiss]);

  if (!isLoading) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_center,#021C49_0%,#031334_100%)] px-6 select-none"
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      {/* Subtle ambient gold aura */}
      <div className="pointer-events-none absolute inset-0 opacity-20" aria-hidden="true">
        <div className="absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4B98C] blur-[140px]" />
      </div>

      {/* Main preloader content container */}
      <div className="preloader-content relative z-10 flex flex-col items-center">
        {/* Portrait SVG wireframe drawing container */}
        <div
          ref={svgContainerRef}
          className="relative mb-5 flex h-56 w-48 items-center justify-center sm:h-72 sm:w-60 drop-shadow-[0_4px_24px_rgba(250,246,240,0.2)]"
          aria-hidden="true"
        />

        {/* Text container: Word-by-word blur-to-sharp reveal (Anna Univ reference style) */}
        <div className="preloader-text mt-2 text-center max-w-md sm:max-w-xl px-4">
          {/* Brand/Name in Champagne Gold */}
          <h2
            className={`font-bold tracking-widest text-[#D4B98C] sm:text-xl drop-shadow-[0_2px_12px_rgba(212,185,140,0.35)] ${isTamil ? "text-lg tamil-text leading-snug" : "text-base"
              }`}
          >
            {line1Words.map((word, i) => (
              <span key={`w1-${i}`} className="brand-word mr-2 inline-block">
                {word}
              </span>
            ))}
          </h2>

          {/* Role/Subtitle in Soft Ivory with full Tamil ligatures preserved */}
          <p
            className={`mt-2 font-light tracking-wide text-[#FAF6F0]/85 ${isTamil ? "text-sm sm:text-base tamil-text leading-relaxed" : "text-xs sm:text-sm"
              }`}
          >
            {line2Words.map((word, i) => (
              <span key={`w2-${i}`} className="slogan-word mr-1.5 inline-block">
                {word}
              </span>
            ))}
          </p>

          {/* Welcome line — elegant champagne gold greeting with accent lines */}
          <p
            className={`mt-3.5 text-xs sm:text-sm font-medium tracking-widest text-[#D4B98C]/90 flex items-center justify-center gap-2 drop-shadow-[0_1px_8px_rgba(212,185,140,0.25)] ${isTamil ? "tamil-text" : "uppercase"
              }`}
          >
            <span className="h-[1px] w-5 sm:w-8 bg-[#D4B98C]/35" aria-hidden="true" />
            <span className="flex items-center gap-1.5">
              {welcomeWords.map((word, i) => (
                <span key={`w3-${i}`} className="welcome-word inline-block">
                  {word}
                </span>
              ))}
            </span>
            <span className="h-[1px] w-5 sm:w-8 bg-[#D4B98C]/35" aria-hidden="true" />
          </p>
        </div>
      </div>

      {/* Thin gold progress line at bottom */}
      <div
        className="preloader-progress absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-transparent via-[#D4B98C] to-transparent"
        aria-hidden="true"
      />
    </div>
  );
}