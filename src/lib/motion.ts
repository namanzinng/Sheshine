import type { Variants, Transition } from "framer-motion";

/** Shared spring used across the app for a fluid, premium feel. */
export const spring: Transition = {
  type: "spring",
  stiffness: 320,
  damping: 30,
  mass: 0.9,
};

export const easeFluid: Transition = {
  duration: 0.5,
  ease: [0.22, 1, 0.36, 1],
};

/** Fade + rise — the default entrance for sections and cards. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: easeFluid },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6 } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  show: { opacity: 1, scale: 1, transition: spring },
};

/** Parent that staggers children entrances. */
export const stagger = (delayChildren = 0.05, stagger = 0.07): Variants => ({
  hidden: {},
  show: {
    transition: { delayChildren, staggerChildren: stagger },
  },
});

/** Slide variants for page/route transitions. */
export const pageTransition: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: easeFluid },
  exit: { opacity: 0, y: -8, transition: { duration: 0.25 } },
};

/** Card hover lift (use with whileHover). */
export const hoverLift = {
  y: -6,
  transition: spring,
};
