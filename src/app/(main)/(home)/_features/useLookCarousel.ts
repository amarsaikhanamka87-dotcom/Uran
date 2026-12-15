"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

const SLIDE_WIDTH = 300;
const AUTOPLAY_MS = 3600;
const PAUSE_MS = 8000;

/**
 * Scroll-snap carousel of `count` looks that advances every 3.6 s. Touching, scrolling or pressing a control pauses it
 * for 8 s; it does not autoplay when the visitor prefers reduced motion.
 */
export function useLookCarousel(count: number) {
  const [index, setIndex] = useState(0);
  const [track, setTrack] = useState<HTMLDivElement | null>(null);
  const pausedUntil = useRef(0);
  const indexRef = useRef(0);
  const reducedMotion = useReducedMotion();

  const scrollToLook = useCallback(
    (next: number) => {
      track?.scrollTo({ left: next * SLIDE_WIDTH, behavior: reducedMotion ? "auto" : "smooth" });
    },
    [track, reducedMotion],
  );

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      if (Date.now() < pausedUntil.current) return;
      scrollToLook((indexRef.current + 1) % count);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [count, reducedMotion, scrollToLook]);

  const pause = () => {
    pausedUntil.current = Date.now() + PAUSE_MS;
  };

  const go = (next: number) => {
    pause();
    scrollToLook((next + count) % count);
  };

  const onScroll = (event: React.UIEvent<HTMLDivElement>) => {
    const next = Math.max(0, Math.min(count - 1, Math.round(event.currentTarget.scrollLeft / SLIDE_WIDTH)));
    indexRef.current = next;
    setIndex(next);
  };

  return { index, setTrack, pause, go, onScroll };
}
