'use client';

import { AnchorHTMLAttributes, forwardRef } from 'react';

interface NavLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  active?: boolean;
}

export const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>(
  ({ active = false, className = '', children, ...props }, ref) => {
    const baseClasses = 'nav-link';
    const activeClass = active ? 'nav-link-active' : '';

    return (
      <a
        ref={ref}
        className={`${baseClasses} ${activeClass} ${className}`}
        aria-current={active ? 'page' : undefined}
        {...props}
      >
        {children}
      </a>
    );
  }
);

NavLink.displayName = 'NavLink';