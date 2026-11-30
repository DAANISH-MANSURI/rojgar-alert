'use client';

import { HTMLAttributes } from 'react';

interface LogoProps extends HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

const sizeClasses = {
  sm: 'text-base',
  md: 'text-lg',
  lg: 'text-xl',
};

const taglineClasses = {
  sm: 'text-[11px]',
  md: 'text-xs',
  lg: 'text-sm',
};

export function Logo({ size = 'md', showTagline = true, className = '', ...props }: LogoProps) {
  return (
    <div className={`flex flex-col lg:flex-row lg:items-center lg:gap-3 ${className}`} {...props}>
      <span className={`font-bold text-main-text tracking-tight ${sizeClasses[size]}`}>Rojgar Alert</span>
      {showTagline && (
        <span className={`font-medium text-primary-blue ${taglineClasses[size]} mt-0.5 lg:mt-0`}>
          आपकी नौकरी, आपकी नई शुरुआत!
        </span>
      )}
    </div>
  );
}