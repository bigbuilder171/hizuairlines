import React from 'react';
import { motion } from 'framer-motion';
import './Button.css';

/**
 * Neumorphic Button Component
 * Features tactile press animation and customizable variants
 */
const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  disabled = false,
  onClick,
  className = '',
  type = 'button',
  icon: Icon,
  iconPosition = 'left'
}) => {
  return (
    <motion.button
      className={`neu-button neu-button--${variant} neu-button--${size} ${className}`}
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 17
      }}
    >
      {Icon && iconPosition === 'left' && (
        <span className="neu-button__icon neu-button__icon--left">
          <Icon />
        </span>
      )}
      <span className="neu-button__text">{children}</span>
      {Icon && iconPosition === 'right' && (
        <span className="neu-button__icon neu-button__icon--right">
          <Icon />
        </span>
      )}
    </motion.button>
  );
};

export default Button;
