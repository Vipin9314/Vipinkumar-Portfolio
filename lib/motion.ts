const smoothEase = [0.22, 1, 0.36, 1] as const;

export function slideInFromLeft(delay: number) {
  return {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        delay,
        duration: 0.55,
        ease: smoothEase,
      },
    },
  };
}

export function slideInFromRight(delay: number) {
  return {
    hidden: { x: 50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        delay,
        duration: 0.55,
        ease: smoothEase,
      },
    },
  };
}

export const slideInFromTop = {
  hidden: { y: -32, opacity: 0, scale: 1.06 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      delay: 0.15,
      duration: 0.6,
      ease: smoothEase,
    },
  },
};

export function wordStaggerContainer(
  staggerChildren = 0.16,
  delayChildren = 0.35
) {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  };
}

export const wordRevealItem = {
  hidden: {
    opacity: 0,
    y: 26,
    scale: 1.16,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.6,
      ease: smoothEase,
    },
  },
};

export const areaRevealViewport = {
  once: true,
  amount: 0.12,
} as const;

export function areaReveal(delay = 0) {
  return {
    initial: { opacity: 0, y: 34, scale: 1.05 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: areaRevealViewport,
    transition: {
      duration: 0.65,
      delay,
      ease: smoothEase,
    },
  };
}

export const zoomOutEase = [0.16, 1, 0.3, 1] as const;
