"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useSmoothScrollTo } from "@/components/providers/SmoothScrollProvider";

export function ScrollToTopIndicator() {
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const smoothScrollTo = useSmoothScrollTo();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 260);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    if (smoothScrollTo) {
      smoothScrollTo(0, {
        immediate: Boolean(prefersReducedMotion),
        duration: 1.1,
      });
      return;
    }
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 inset-x-0 z-[60] h-[2.5px] bg-primary/10 pointer-events-none"
      >
        <motion.div
          className="h-full bg-accent origin-left"
          style={{ scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress }}
        />
      </div>

      <AnimatePresence>
        {visible && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            title="Back to top"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.9 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.9 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="group fixed bottom-[4.5rem] right-4 md:bottom-7 md:right-7 z-40 w-12 h-12 rounded-full bg-secondary/95 backdrop-blur-md text-primary shadow-[0_14px_34px_-12px_rgb(var(--color-primary)/0.45)] hover:bg-primary hover:text-secondary transition-colors flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-secondary"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 48 48"
              className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
            >
              <circle
                cx="24"
                cy="24"
                r="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="opacity-15"
              />
              <motion.circle
                cx="24"
                cy="24"
                r="22"
                fill="none"
                stroke="rgb(var(--color-accent))"
                strokeWidth="2"
                strokeLinecap="round"
                style={{
                  pathLength: prefersReducedMotion
                    ? scrollYProgress
                    : smoothProgress,
                }}
              />
            </svg>
            <ArrowUp
              className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
