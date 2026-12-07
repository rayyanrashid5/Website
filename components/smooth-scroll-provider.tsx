"use client";

import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";

const LenisContext = createContext<Lenis | null>(null);

let currentLenis: Lenis | null = null;
const listeners = new Set<() => void>();

function subscribeToLenis(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getLenisSnapshot() {
  return currentLenis;
}

function getServerLenisSnapshot() {
  return null;
}

function publishLenis(instance: Lenis | null) {
  currentLenis = instance;
  listeners.forEach((listener) => listener());
}

export function useSmoothScroll() {
  return useContext(LenisContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisInstance = useSyncExternalStore(
    subscribeToLenis,
    getLenisSnapshot,
    getServerLenisSnapshot,
  );

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (reduceMotion || coarsePointer) return;

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
      anchors: true,
      wheelMultiplier: 0.9,
    });

    // The startup screen can mount before this provider finishes initializing.
    // Carry its lock through initialization so the page cannot scroll underneath it.
    if (document.documentElement.dataset.wbrIntro === "active") lenis.stop();

    const updateScrollTrigger = () => ScrollTrigger.update();
    lenis.on("scroll", updateScrollTrigger);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const lock = () => lenis.stop();
    const unlock = () => lenis.start();
    window.addEventListener("wbr:scroll-lock", lock);
    window.addEventListener("wbr:scroll-unlock", unlock);

    publishLenis(lenis);
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("wbr:scroll-lock", lock);
      window.removeEventListener("wbr:scroll-unlock", unlock);
      lenis.off("scroll", updateScrollTrigger);
      gsap.ticker.remove(tick);
      lenis.destroy();
      if (currentLenis === lenis) publishLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenisInstance}>{children}</LenisContext.Provider>;
}
