"use client";

import { useEffect, useRef } from "react";

const maxMarks = 8;
const rippleDelays = [0, 100, 200];
const ripple = { start: 0.3, end: 6.76, opacity: 0.55, duration: 1000 };

export default function PointerEffects() {
  const layerRef = useRef(null);

  useEffect(() => {
    const marks = layerRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const touchOnly = window.matchMedia("(hover: none) and (pointer: coarse)");
    const active = new Map();
    let listeners;

    function emitRipple(event, delay) {
      const mark = document.createElement("span");
      mark.className = "pointer-effect pointer-effect--ripple";
      mark.style.left = `${event.clientX}px`;
      mark.style.top = `${event.clientY}px`;
      marks.append(mark);

      const animation = mark.animate([
        { transform: `scale(${ripple.start})`, opacity: ripple.opacity },
        { transform: `scale(${ripple.end})`, opacity: 0 },
      ], { duration: ripple.duration, delay, easing: "ease-out", fill: "forwards" });
      active.set(animation, mark);
      const remove = () => {
        active.delete(animation);
        mark.remove();
      };
      animation.onfinish = remove;
      animation.oncancel = remove;
    }

    function onPress(event) {
      if (event.pointerType !== "mouse" || event.button !== 0) return;

      // Reserve room for all three rings without letting rapid clicks grow the overlay.
      while (active.size > maxMarks - rippleDelays.length) {
        const [animation, mark] = active.entries().next().value;
        active.delete(animation);
        animation.cancel();
        mark.remove();
      }
      for (const delay of rippleDelays) emitRipple(event, delay);
    }

    function stop() {
      listeners?.abort();
      for (const animation of active.keys()) animation.cancel();
      active.clear();
      marks.replaceChildren();
    }

    function sync() {
      stop();
      if (!motion.matches || touchOnly.matches) return;
      listeners = new AbortController();
      const options = { passive: true, signal: listeners.signal };
      window.addEventListener("pointerdown", onPress, options);
    }

    sync();
    motion.addEventListener("change", sync);
    touchOnly.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      touchOnly.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return <div ref={layerRef} aria-hidden="true" className="pointer-overlay pointer-events-none fixed inset-0 z-60 overflow-hidden" />;
}
