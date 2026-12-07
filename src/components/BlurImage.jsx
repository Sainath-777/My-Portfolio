"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";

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
  fallbackIcon: FallbackIcon = ImageOff,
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
        <span className="text-xs font-medium opacity-50">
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
      {isLoading && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-soft-ivory dark:bg-deep-navy"
        />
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
