"use client";

import React, { useState, useEffect, useRef } from "react";

export default function FooterClock() {
  const [time, setTime] = useState("");
  const serverOffsetRef = useRef(0);
  const isSyncedRef = useRef(false);

  useEffect(() => {
    let isMounted = true;

    const updateDisplay = () => {
      const now = new Date(Date.now() + serverOffsetRef.current);
      setTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    };

    // Synchronize with server time endpoint to ensure time is fetched from the server,
    // eliminating any dependency on inaccurate client device clocks.
    const syncWithServer = async () => {
      try {
        const start = performance.now();
        const res = await fetch("/api/time", { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const end = performance.now();
        const latency = (end - start) / 2;

        if (isMounted && data.serverTime) {
          const estimatedServerNow = data.serverTime + latency;
          serverOffsetRef.current = estimatedServerNow - Date.now();
          isSyncedRef.current = true;
          updateDisplay();
        }
      } catch (err) {
        console.warn("Server time sync fallback:", err.message);
      }
    };

    // Initial immediate sync & display
    updateDisplay();
    syncWithServer();

    // Tick every 1 second using the calculated server offset
    const interval = setInterval(updateDisplay, 1000);

    // Periodically re-sync every 5 minutes to prevent client drift
    const syncInterval = setInterval(syncWithServer, 5 * 60 * 1000);

    // Re-sync when tab gains focus
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        syncWithServer();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      isMounted = false;
      clearInterval(interval);
      clearInterval(syncInterval);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  if (!time) return null;

  return (
    <span
      className="inline-flex items-center gap-2"
      aria-label={`Current server time in India: ${time} IST`}
    >
      <span className="text-[#021C49]/30 dark:text-[#FAF6F0]/30" aria-hidden="true">•</span>
      <span className="text-[11px] font-semibold tracking-wide">{time} IST</span>
    </span>
  );
}
