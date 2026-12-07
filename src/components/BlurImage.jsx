"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff, Code2 } from "lucide-react";

/**
 * BlurImage - High performance progressive blur-up image loader.
 * Displays a sleek shimmering skeleton placeholder and smoothly transitions
 * from blurred/scaled state to crisp focus when the image loads.
 */
export default function BlurImage({
  src,
  alt = "Image",
  fill = false,
  width,
  height,
  sizes,
  priority = false,
  className = "",
  containerClassName = "",
  fallbackIcon: FallbackIcon = Code2,
  quality = 85,
  ...props
}) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  // If no source or error, show graceful placeholder
  if (!src || hasError) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center bg-[#021C49]/5 dark:bg-[#031334]/80 text-[#021C49]/40 dark:text-[#FAF6F0]/40 border border-[#021C49]/10 dark:border-[#D4B98C]/15 rounded-inherit select-none ${containerClassName}`}
      >
        <FallbackIcon size={36} className="opacity-60 mb-2" />
        <span className="text-xs font-medium tracking-wide opacity-50 uppercase">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${fill ? "w-full h-full" : ""
        } ${containerClassName}`}
    >
      {/* 1. Shimmer Pulse Skeleton (Shown while loading) */}
      {isLoading && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 flex items-center justify-center bg-[#FAF6F0]/80 dark:bg-[#031334]/90 backdrop-blur-sm transition-opacity duration-500 animate-pulse pointer-events-none"
        >
          {/* Subtle animated gradient sweep */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4B98C]/20 dark:via-[#D4B98C]/10 to-transparent -translate-x-full animate-[shimmer_1.8s_infinite]" />

          {/* Ambient center blur icon badge */}
          <div className="p-3 rounded-2xl bg-white/40 dark:bg-[#021C49]/50 backdrop-blur-md border border-[#021C49]/10 dark:border-[#D4B98C]/20 shadow-sm opacity-60">
            <FallbackIcon size={24} className="text-[#021C49]/60 dark:text-[#D4B98C] animate-pulse" />
          </div>
        </div>
      )}

      {/* 2. Optimized Image with Progressive Blur-Up Effect */}
      <Image
        src={src}
        alt={alt}
        fill={fill}
        width={!fill ? width : undefined}
        height={!fill ? height : undefined}
        sizes={sizes}
        priority={priority}
        quality={quality}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setIsLoading(false);
          setHasError(true);
        }}
        className={`transition-all duration-700 ease-out ${isLoading
            ? "scale-105 blur-lg opacity-40 grayscale-[25%]"
            : "scale-100 blur-0 opacity-100 grayscale-0"
          } ${className}`}
        {...props}
      />
    </div>
  );
}
