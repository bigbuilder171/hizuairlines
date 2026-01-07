import React from 'react';
import { motion } from 'framer-motion';
import './Card.css';

/**
 * Neumorphic Card Component
 * Used for destination cards, flight info, and content sections
 */
const Card = ({ 
  children, 
  className = '',
  hover = true,
  onClick,
  variant = 'raised'
}) => {
  const hoverAnimation = hover ? {
    y: -8,
    scale: 1.02,
    boxShadow: '16px 16px 32px var(--neu-shadow-dark), -16px -16px 32px var(--neu-shadow-light)'
  } : {};

  return (
    <motion.div
      className={`neu-card neu-card--${variant} ${className}`}
      onClick={onClick}
      whileHover={hoverAnimation}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20
      }}
    >
      {children}
    </motion.div>
  );
};

export default Card;
