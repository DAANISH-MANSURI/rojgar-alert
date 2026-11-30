'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { NavLink } from './NavLink';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: Array<{ label: string; href: string; active?: boolean }>;
  moreItems?: Array<{ label: string; href: string }>;
}

export function MobileMenu({ isOpen, onClose, navItems, moreItems = [] }: MobileMenuProps) {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);
  const focusableElementsRef = useRef<HTMLElement[]>([]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (!isOpen) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab') {
        const focusableElements = focusableElementsRef.current;
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey) {
          if (document.activeElement === firstElement) {
            event.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            event.preventDefault();
            firstElement.focus();
          }
        }
      }
    },
    [isOpen, onClose]
  );

  const handleBackdropClick = useCallback(
    (event: React.MouseEvent) => {
      if (event.target === backdropRef.current) {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      previousActiveElement.current = document.activeElement as HTMLElement;
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', handleKeyDown);

      setTimeout(() => {
        const menu = menuRef.current;
        if (menu) {
          focusableElementsRef.current = Array.from(
            menu.querySelectorAll<HTMLElement>(
              'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
            )
          );
          const firstFocusable = focusableElementsRef.current[0];
          if (firstFocusable) {
            firstFocusable.focus();
          }
        }
      }, 0);
    } else {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
      if (previousActiveElement.current) {
        previousActiveElement.current.focus();
      }
    }

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  return (
    <>
      <div
        ref={backdropRef}
        className="fixed inset-0 bg-black/50 z-40 transition-opacity duration-200"
        onClick={handleBackdropClick}
        aria-hidden="true"
      />
      <aside
        ref={menuRef}
        className="fixed top-0 right-0 h-full w-full max-w-sm bg-white z-50 shadow-lg transform transition-transform duration-300 ease-out"
        role="dialog"
        aria-modal="true"
        aria-label="Main navigation"
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b border-light-grey">
            <span className="font-semibold text-main-text">Menu</span>
            <button
              type="button"
              className="p-2 rounded-md text-main-text/70 hover:bg-light-grey hover:text-main-text transition-colors focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2"
              onClick={onClose}
              aria-label="Close menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto p-4 space-y-2" aria-label="Main navigation">
            <ul className="space-y-1" role="list">
              {navItems.map((item) => {
                const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <NavLink
                      href={item.href}
                      active={isActive}
                      onClick={onClose}
                      className="block w-full text-left px-3 py-3 text-base rounded-md"
                    >
                      {item.label}
                    </NavLink>
                  </li>
                );
              })}
              {moreItems.length > 0 && (
                <MobileMoreMenu items={moreItems} onClose={onClose} />
              )}
            </ul>
          </nav>
        </div>
      </aside>
    </>
  );
}

interface MobileMoreMenuProps {
  items: Array<{ label: string; href: string }>;
  onClose: () => void;
}

function MobileMoreMenu({ items, onClose }: MobileMoreMenuProps) {
  const [expanded, setExpanded] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (expanded) {
      const focusable = listRef.current?.querySelectorAll<HTMLElement>('a[href]');
      focusable?.[0]?.focus();
    }
  }, [expanded]);

  return (
    <li>
      <button
        ref={buttonRef}
        type="button"
        className="w-full flex items-center justify-between px-3 py-3 text-base font-medium text-main-text/80 rounded-md hover:text-primary-blue hover:bg-light-blue transition-colors focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        aria-controls="mobile-more-menu"
      >
        <span>More</span>
        <svg
          className={`w-5 h-5 text-main-text/60 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <ul
        ref={listRef}
        id="mobile-more-menu"
        role="list"
        className={`mt-1 ml-4 space-y-1 border-l-2 border-light-blue pl-3 transition-all duration-200 ${expanded ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}
        aria-label="More menu items"
      >
        {items.map((item) => (
          <li key={item.href}>
            <NavLink
              href={item.href}
              onClick={onClose}
              className="block w-full text-left px-3 py-2 text-sm text-main-text/70 rounded-md hover:text-primary-blue hover:bg-light-blue transition-colors"
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </li>
  );
}

