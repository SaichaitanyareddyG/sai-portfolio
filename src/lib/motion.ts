import type { Transition, Variants } from "framer-motion";

// spec-visual-direction-v2.md §3 — never `linear` or `ease`. Entrances
// decelerate, interactions spring; that contrast is what reads as designed.
export const EASE_OUT: Transition["ease"] = [0.16, 1, 0.3, 1];
export const EASE_IN_OUT: Transition["ease"] = [0.65, 0, 0.35, 1];
export const SPRING: Transition = { type: "spring", stiffness: 260, damping: 26 };

export const DURATION = {
  micro: 0.15,
  standard: 0.4,
  large: 0.7,
} as const;

// Fade + 16px rise, triggered once at ~15% visibility — never re-animate on
// scroll-back, that's the standard amateur tell.
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.standard, ease: EASE_OUT },
  },
};

export const revealViewport = { once: true, amount: 0.15 };

// 60–80ms stagger for grouped entries (journey stops, chips, skill items).
export const staggerContainer = (staggerMs: number = 70): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: staggerMs / 1000 },
  },
});

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.standard, ease: EASE_OUT },
  },
};
