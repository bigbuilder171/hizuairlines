import React from 'react';
import { motion } from 'framer-motion';
import './AnimatedIcons.css';

/**
 * Airplane Icon with takeoff/landing animation
 */
export const AirplaneIcon = ({ className = '' }) => (
  <motion.svg
    className={`animated-icon ${className}`}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    whileHover={{ 
      rotate: [-45, -35, -45],
      y: [-2, -6, -2]
    }}
    transition={{ duration: 0.5 }}
  >
    <path
      d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"
      fill="currentColor"
    />
  </motion.svg>
);

/**
 * Calendar Icon with pulse animation
 */
export const CalendarIcon = ({ className = '' }) => (
  <motion.svg
    className={`animated-icon ${className}`}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    whileHover={{ scale: [1, 1.1, 1] }}
    transition={{ duration: 0.3 }}
  >
    <path
      d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2zm-8 4H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z"
      fill="currentColor"
    />
  </motion.svg>
);

/**
 * Seat Icon with subtle bounce
 */
export const SeatIcon = ({ className = '' }) => (
  <motion.svg
    className={`animated-icon ${className}`}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    whileHover={{ y: [-1, -3, -1] }}
    transition={{ duration: 0.4 }}
  >
    <path
      d="M4 18v3h3v-3h10v3h3v-6H4zm15-8h3v3h-3zM2 10h3v3H2zm15 3H7V5c0-1.1.9-2 2-2h6c1.1 0 2 .9 2 2v8z"
      fill="currentColor"
    />
  </motion.svg>
);

/**
 * Luggage Icon with lift animation
 */
export const LuggageIcon = ({ className = '' }) => (
  <motion.svg
    className={`animated-icon ${className}`}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    whileHover={{ y: -4 }}
    transition={{ type: 'spring', stiffness: 300 }}
  >
    <path
      d="M17 6h-2V3c0-.55-.45-1-1-1h-4c-.55 0-1 .45-1 1v3H7c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2 0 .55.45 1 1 1s1-.45 1-1h6c0 .55.45 1 1 1s1-.45 1-1c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM9.5 18H8V9h1.5v9zm3.25 0h-1.5V9h1.5v9zm.75-12h-3V3.5h3V6zM16 18h-1.5V9H16v9z"
      fill="currentColor"
    />
  </motion.svg>
);

/**
 * Location Pin Icon with bounce
 */
export const LocationIcon = ({ className = '' }) => (
  <motion.svg
    className={`animated-icon ${className}`}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    whileHover={{ 
      y: [0, -4, 0],
      transition: { duration: 0.5 }
    }}
  >
    <path
      d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
      fill="currentColor"
    />
  </motion.svg>
);

/**
 * User Icon with scale animation
 */
export const UserIcon = ({ className = '' }) => (
  <motion.svg
    className={`animated-icon ${className}`}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    whileHover={{ scale: 1.1 }}
    transition={{ duration: 0.2 }}
  >
    <path
      d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
      fill="currentColor"
    />
  </motion.svg>
);

/**
 * Search Icon with rotate animation
 */
export const SearchIcon = ({ className = '' }) => (
  <motion.svg
    className={`animated-icon ${className}`}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    whileHover={{ rotate: 15 }}
    transition={{ duration: 0.2 }}
  >
    <path
      d="M15.5 14h-.79l-.28-.27c.98-1.14 1.57-2.62 1.57-4.23 0-3.59-2.91-6.5-6.5-6.5S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"
      fill="currentColor"
    />
  </motion.svg>
);
