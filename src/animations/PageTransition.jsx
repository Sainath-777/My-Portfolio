"use client";

import { motion } from "framer-motion";

// Default page transition (pure opacity to preserve position: sticky on page content)
const defaultVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      duration: 0.35,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.25,
      ease: [0.55, 0.085, 0.68, 0.53]
    }
  }
};

// Fade-only transition
const fadeVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.3 }
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2 }
  }
};

// Slide transition
const slideVariants = {
  initial: { opacity: 0, x: 100 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: "easeOut" }
  },
  exit: {
    opacity: 0,
    x: -100,
    transition: { duration: 0.3, ease: "easeIn" }
  }
};

// Scale transition
const scaleVariants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: [0.34, 1.56, 0.64, 1] // Spring-like
    }
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.3 }
  }
};

// Combined transition (fade + scale)
const combinedVariants = {
  initial: { opacity: 0, scale: 0.95, y: 20 },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.43, 0.13, 0.23, 0.96]
    }
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: -20,
    transition: { duration: 0.3 }
  }
};

// Custom hook for page transitions
export function usePageTransition(duration = 0.4) {
  const variants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration }
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: duration * 0.75 }
    }
  };

  return variants;
}

export default function PageTransition({
  children,
  className = "",
  variant = "default", // 'default', 'fade', 'slide', 'scale', 'combined'
  delay = 0,
  customVariants = null
}) {
  const variantMap = {
    default: defaultVariants,
    fade: fadeVariants,
    slide: slideVariants,
    scale: scaleVariants,
    combined: combinedVariants
  };

  const selectedVariants = customVariants || variantMap[variant] || defaultVariants;

  // Add delay to animate transition
  const delayedVariants = {
    ...selectedVariants,
    animate: {
      ...selectedVariants.animate,
      transition: {
        ...selectedVariants.animate?.transition,
        delay
      }
    }
  };

  return (
    <motion.div
      variants={delayedVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Quick access components for specific transitions
export function FadeTransition({ children, className = "", delay = 0 }) {
  return (
    <PageTransition
      variant="fade"
      className={className}
      delay={delay}
    >
      {children}
    </PageTransition>
  );
}

export function SlideTransition({ children, className = "", delay = 0 }) {
  return (
    <PageTransition
      variant="slide"
      className={className}
      delay={delay}
    >
      {children}
    </PageTransition>
  );
}

export function ScaleTransition({ children, className = "", delay = 0 }) {
  return (
    <PageTransition
      variant="scale"
      className={className}
      delay={delay}
    >
      {children}
    </PageTransition>
  );
}