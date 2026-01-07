import React, { forwardRef } from 'react';
import './Input.css';

/**
 * Neumorphic Input Component
 * Inset design for form fields
 */
const Input = forwardRef(({ 
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  icon: Icon,
  className = '',
  required = false,
  ...props
}, ref) => {
  return (
    <div className={`neu-input-wrapper ${className}`}>
      {label && (
        <label className="neu-input__label">
          {label}
          {required && <span className="neu-input__required">*</span>}
        </label>
      )}
      <div className="neu-input-container">
        {Icon && (
          <span className="neu-input__icon">
            <Icon />
          </span>
        )}
        <input
          ref={ref}
          type={type}
          className={`neu-input ${Icon ? 'neu-input--with-icon' : ''} ${error ? 'neu-input--error' : ''}`}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          {...props}
        />
      </div>
      {error && <span className="neu-input__error">{error}</span>}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
