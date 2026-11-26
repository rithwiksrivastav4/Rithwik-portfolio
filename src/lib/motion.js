export const EASE_PREMIUM = [0.22, 1, 0.36, 1];
export const CSS_EASE_PREMIUM = "cubic-bezier(0.22, 1, 0.36, 1)";

export const TIMING = {
  micro: 0.18,
  button: 0.24,
  cardHover: 0.28,
  reveal: 0.55,
  hero: 0.8,
  modal: 0.35,
  stagger: 0.065,
};

export const VIEWPORT_ONCE = { once: true, amount: 0.18 };

export const fadeUp = (delay = 0, distance = 18) => ({
  initial: { opacity: 0, y: distance },
  whileInView: { opacity: 1, y: 0 },
  viewport: VIEWPORT_ONCE,
  transition: {
    duration: TIMING.reveal,
    delay,
    ease: EASE_PREMIUM,
  },
});

export const maskLineReveal = (delay = 0) => ({
  initial: { opacity: 0, y: "100%" },
  whileInView: { opacity: 1, y: "0%" },
  viewport: VIEWPORT_ONCE,
  transition: {
    duration: TIMING.reveal,
    delay,
    ease: EASE_PREMIUM,
  },
});

export const staggerContainer = (stagger = TIMING.stagger, delayChildren = 0) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
});

export const staggerItem = (distance = 16) => ({
  hidden: { opacity: 0, y: distance },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: TIMING.reveal,
      ease: EASE_PREMIUM,
    },
  },
});
