"use client";

import { ThemeProvider } from "../context/ThemeContext";
import PointerEffects from "./PointerEffects";
import SplashCursor from "./SplashCursor";
import ScrollToTop from "./ScrollToTop";

export default function ClientProviders({ children }) {
  return (
    <ThemeProvider>
      <ScrollToTop />
      <SplashCursor />
      <PointerEffects />
      {children}
    </ThemeProvider>
  );
}
