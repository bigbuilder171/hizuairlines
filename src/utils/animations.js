/**
 * Framer Motion Animation Variants
 * Reusable animation configurations for consistent motion throughout the app
 */

/**
 * Fade In animations
 */
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.5, ease: [0.33, 1, 0.68, 1] }
  },
  exit: { 
    opacity: 0,
    transition: { duration: 0.3 }
  }
};

/**
 * Slide Up animations
 */
export const slideUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] }
  },
  exit: { 
    opacity: 0, 
    y: 30,
    transition: { duration: 0.3 }
  }
};

/**
 * Slide Down animations
 */
export const slideDown = {
  hidden: { opacity: 0, y: -50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] }
  }
};

/**
 * Scale In animations (for cards and modals)
 */
export const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }
  },
  exit: { 
    opacity: 0, 
    scale: 0.9,
    transition: { duration: 0.2 }
  }
};

/**
 * Float animation (continuous loop)
 */
export const float = {
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

/**
 * Stagger Container (for lists and grids)
 */
export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

/**
 * Stagger Item (child of staggerContainer)
 */
export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: [0.33, 1, 0.68, 1] }
  }
};

/**
 * Page Transition variants
 */
export const pageTransition = {
  initial: { opacity: 0, x: -20 },
  animate: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.5, ease: [0.65, 0, 0.35, 1] }
  },
  exit: { 
    opacity: 0, 
    x: 20,
    transition: { duration: 0.3 }
  }
};

/**
 * Card Hover effect
 */
export const cardHover = {
  rest: {
    scale: 1,
    y: 0,
    transition: { duration: 0.3, ease: [0.33, 1, 0.68, 1] }
  },
  hover: {
    scale: 1.02,
    y: -8,
    transition: { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }
  },
  tap: {
    scale: 0.98,
    transition: { duration: 0.1 }
  }
};

/**
 * Button Press effect
 */
export const buttonPress = {
  rest: { 
    scale: 1,
    boxShadow: '8px 8px 16px rgba(163, 177, 198, 0.6), -8px -8px 16px rgba(255, 255, 255, 0.9)'
  },
  hover: { 
    scale: 1.02,
    boxShadow: '12px 12px 24px rgba(163, 177, 198, 0.6), -12px -12px 24px rgba(255, 255, 255, 0.9)'
  },
  tap: { 
    scale: 0.98,
    boxShadow: 'inset 4px 4px 8px rgba(163, 177, 198, 0.5), inset -4px -4px 8px rgba(255, 255, 255, 0.5)'
  }
};

/**
 * Navbar Scroll animation
 */
export const navbarScroll = {
  top: {
    background: 'rgba(232, 244, 248, 0.7)',
    boxShadow: 'none',
    transition: { duration: 0.3 }
  },
  scrolled: {
    background: 'rgba(232, 244, 248, 1)',
    boxShadow: '0 8px 16px rgba(163, 177, 198, 0.3)',
    transition: { duration: 0.3 }
  }
};

/**
 * Modal/Overlay animations
 */
export const overlay = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.3 }
  },
  exit: { 
    opacity: 0,
    transition: { duration: 0.2 }
  }
};

export const modal = {
  hidden: { opacity: 0, scale: 0.9, y: 50 },
  visible: { 
    opacity: 1, 
    scale: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }
  },
  exit: { 
    opacity: 0, 
    scale: 0.95,
    y: 20,
    transition: { duration: 0.2 }
  }
};

/**
 * Parallax Cloud Layer animation
 */
export const cloudLayer = (speed) => ({
  animate: {
    x: [-1000, 1000],
    transition: {
      duration: 60 / speed,
      repeat: Infinity,
      ease: "linear"
    }
  }
});

/**
 * Airplane Flying animation
 */
export const flyingPlane = (duration = 30) => ({
  animate: {
    x: [-200, window.innerWidth + 200],
    y: [0, -50, 0],
    transition: {
      duration,
      repeat: Infinity,
      ease: "linear"
    }
  }
});
