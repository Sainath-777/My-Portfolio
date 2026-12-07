"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

const PreloadContext = createContext({
  isLoading: false,
  isFinished: true,
  finishLoading: () => {}
});

export function PreloadProvider({ children }) {
  const [isLoading, setIsLoading] = useState(true);
  const [isFinished, setIsFinished] = useState(false);

  const finishLoading = useCallback(() => {
    setIsLoading(false);
    setIsFinished(true);
    if (typeof window !== "undefined") {
      window.__PRELOADER_FINISHED__ = true;
      window.dispatchEvent(new CustomEvent("preloader:finished"));
    }
  }, []);

  return (
    <PreloadContext.Provider value={{ isLoading, isFinished, finishLoading }}>
      {children}
    </PreloadContext.Provider>
  );
}

export const usePreload = () => useContext(PreloadContext);
