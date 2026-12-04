import React from 'react';
import { Link } from 'react-router-dom';

export const StrideLogo = ({
  size = 'default',
  light = true,
  variant = 'horizontal',
  link = true,
  className = '',
}) => {
  // Select proper logo variant:
  // For dark backgrounds (light=true): use white text variants
  // For light backgrounds (light=false): use dark text variants
  const src =
    variant === 'stacked'
      ? light
        ? '/stride-logo-white.webp'
        : '/stride-logo.webp'
      : light
      ? '/stride-logo-horizontal-white.webp'
      : '/stride-logo-horizontal.webp';

  const sizeClasses = {
    sm: 'h-8 sm:h-9',
    default: 'h-11 sm:h-12',
    lg: 'h-14 sm:h-16',
    xl: 'h-20 sm:h-24',
  }[size] || 'h-11 sm:h-12';

  const logoElement = (
    <div className={`flex items-center group transition-transform duration-200 hover:scale-[1.02] ${className}`}>
      <img
        src={src}
        alt="STRIDE — Dr. George Joseph | Orthopaedics & Sports Surgery"
        className={`${sizeClasses} w-auto object-contain select-none`}
        loading="eager"
      />
    </div>
  );

  if (!link) return logoElement;
  return (
    <Link to="/" className="inline-block focus:outline-none" aria-label="STRIDE Home">
      {logoElement}
    </Link>
  );
};

export default StrideLogo;
