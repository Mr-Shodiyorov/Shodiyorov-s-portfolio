import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import "./ScrollToTop.css";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const tickingRef = useRef(false);
  const visibleRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;

      window.requestAnimationFrame(() => {
        const nextVisible = (window.scrollY || 0) > 500;

        // faqat o‘zgarganda state update
        if (nextVisible !== visibleRef.current) {
          visibleRef.current = nextVisible;
          setIsVisible(nextVisible);
        }

        tickingRef.current = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    // initial check
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="scroll-to-top"
          onClick={scrollToTop}
          role="button"
          tabIndex={0}
          aria-label="Scroll to top"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") scrollToTop();
          }}
          initial={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.8, y: 50, rotate: 180 }
          }
          animate={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 1, scale: 1, y: 0, rotate: 0 }
          }
          exit={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.8, y: 50, rotate: 180 }
          }
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5, ease: "easeInOut" }}
          whileHover={
            shouldReduceMotion
              ? undefined
              : {
                  scale: 1.1,
                  boxShadow: "0 0 30px rgba(255, 255, 255, 0.4)",
                  y: -5,
                }
          }
          whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
        >
          <svg
            viewBox="0 0 24 24"
            width="30"
            height="30"
            stroke="currentColor"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="18 15 12 9 6 15"></polyline>
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
