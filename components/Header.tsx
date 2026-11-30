'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { Logo } from './Logo';
import { NavLink } from './NavLink';
import { MobileMenu } from './MobileMenu';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Latest Jobs', href: '/jobs/latest' },
  { label: 'Private Jobs', href: '/jobs/private' },
  { label: 'Admit Card', href: '/admit-cards' },
  { label: 'Results', href: '/results' },
  { label: 'Answer Key', href: '/answer-keys' },
  { label: 'Syllabus', href: '/syllabus' },
];

const moreItems = [
  { label: 'Exam Calendar', href: '/exam-calendar' },
  { label: 'Scholarships', href: '/scholarships' },
  { label: 'Career Guides', href: '/career-guides' },
  { label: 'State-wise Jobs', href: '/jobs/state-wise' },
  { label: 'Qualification-wise Jobs', href: '/jobs/qualification-wise' },
  { label: 'Department-wise Jobs', href: '/jobs/department-wise' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Disclaimer', href: '/disclaimer' },
  { label: 'Terms', href: '/terms' },
];

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreExpanded, setMoreExpanded] = useState(false);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const moreMenuRef = useRef<HTMLUListElement>(null);

  const handleMoreKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMoreExpanded(false);
        moreButtonRef.current?.focus();
      } else if (event.key === 'ArrowDown' && !moreExpanded) {
        event.preventDefault();
        setMoreExpanded(true);
      } else if (event.key === 'ArrowUp' && moreExpanded) {
        event.preventDefault();
        moreMenuRef.current?.querySelector('a')?.focus();
      }
    },
    [moreExpanded]
  );

  const handleMenuItemKeyDown = useCallback(
    (event: React.KeyboardEvent, index: number) => {
      const items = moreMenuRef.current?.querySelectorAll('a');
      if (!items) return;

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        const nextIndex = (index + 1) % items.length;
        (items[nextIndex] as HTMLElement).focus();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        const prevIndex = (index - 1 + items.length) % items.length;
        (items[prevIndex] as HTMLElement).focus();
      } else if (event.key === 'Escape') {
        setMoreExpanded(false);
        moreButtonRef.current?.focus();
      } else if (event.key === 'Tab' && event.shiftKey && index === 0) {
        event.preventDefault();
        moreButtonRef.current?.focus();
      }
    },
    []
  );

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (moreExpanded && moreButtonRef.current && moreMenuRef.current) {
        if (!moreButtonRef.current.contains(event.target as Node) && !moreMenuRef.current.contains(event.target as Node)) {
          setMoreExpanded(false);
        }
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [moreExpanded]);

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-light-grey">
      <nav className="container-main" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 lg:h-14">
          <div className="flex items-center gap-4 lg:gap-6">
            <Logo size="lg" showTagline={true} aria-hidden="true" />

            <div className="hidden lg:flex lg:items-center lg:gap-0.5">
              {navItems.map((item) => {
                const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                return (
                  <NavLink key={item.href} href={item.href} active={isActive}>
                    {item.label}
                  </NavLink>
                );
              })}
              <div className="relative" onMouseEnter={() => setMoreExpanded(true)} onMouseLeave={() => setMoreExpanded(false)}>
                <button
                  ref={moreButtonRef}
                  type="button"
                  className="nav-link gap-1"
                  onClick={() => setMoreExpanded(!moreExpanded)}
                  onKeyDown={handleMoreKeyDown}
                  aria-expanded={moreExpanded}
                  aria-haspopup="true"
                  aria-controls="more-menu"
                >
                  More
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${moreExpanded ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <ul
                  ref={moreMenuRef}
                  id="more-menu"
                  role="menu"
                  className={`absolute top-full left-0 mt-1 min-w-[200px] bg-white border border-light-grey rounded-lg shadow-lg opacity-0 invisible transition-all duration-200 z-50 ${moreExpanded ? 'opacity-100 visible' : ''}`}
                  aria-label="More navigation items"
                >
                  {moreItems.map((item, index) => (
                    <li key={item.href} role="none">
                      <NavLink
                        href={item.href}
                        role="menuitem"
                        tabIndex={moreExpanded ? 0 : -1}
                        onKeyDown={(e) => handleMenuItemKeyDown(e, index)}
                        className="block px-4 py-2 text-sm text-main-text/80 hover:bg-light-blue hover:text-primary-blue transition-colors focus:outline-none focus:bg-light-blue focus:text-primary-blue"
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:hidden">
            <button
              type="button"
              className="p-2 rounded-md text-main-text/70 hover:bg-light-grey hover:text-main-text transition-colors focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navItems={navItems}
        moreItems={moreItems}
      />
    </header>
  );
}