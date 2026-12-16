"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import Lenis from "lenis";

type ScrollToFn = (
  target: number | string | HTMLElement,
  options?: { immediate?: boolean; duration?: number },
) => void;

const ScrollToContext = createContext<ScrollToFn | null>(null);

export function useSmoothScrollTo() {
  return useContext(ScrollToContext);
}

export default function SmoothScrollProvider({
  children,
}: {
  children: ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const instance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.5,
    });

    lenisRef.current = instance;

    let rafId = 0;
    function raf(time: number) {
      instance.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      instance.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback<ScrollToFn>((target, options) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        immediate: options?.immediate,
        duration: options?.duration,
      });
      return;
    }

    if (typeof target === "number") {
      window.scrollTo({
        top: target,
        behavior: options?.immediate ? "auto" : "smooth",
      });
    }
  }, []);

  return (
    <ScrollToContext.Provider value={scrollTo}>
      {children}
    </ScrollToContext.Provider>
  );
}
