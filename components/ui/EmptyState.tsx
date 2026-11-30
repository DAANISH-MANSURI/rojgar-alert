'use client';

import { Button } from '@/components/ui/Button';
import { NavLink } from '@/components/NavLink';

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  action?: {
    label: string;
    href: string;
    variant?: 'primary' | 'secondary' | 'ghost';
  };
  className?: string;
  illustration?: 'jobs' | 'search' | 'filter' | 'bookmark' | 'bell' | 'calendar';
}

const illustrations = {
  jobs: (
    <svg className="w-20 h-20 text-main-text/20 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  search: (
    <svg className="w-20 h-20 text-main-text/20 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  ),
  filter: (
    <svg className="w-20 h-20 text-main-text/20 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 18a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l6.414-6.414a1 1 0 00.293-.707V5a1 1 0 011-1h6a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L14.707 11.707A1 1 0 0014 12.293V17a1 1 0 01-1 1H9z" />
    </svg>
  ),
  bookmark: (
    <svg className="w-20 h-20 text-main-text/20 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
    </svg>
  ),
  bell: (
    <svg className="w-20 h-20 text-main-text/20 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
  ),
  calendar: (
    <svg className="w-20 h-20 text-main-text/20 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
};

export function EmptyState({
  title,
  description,
  icon,
  action,
  className = '',
  illustration = 'jobs',
}: EmptyStateProps) {
  return (
    <div className={`empty-state flex flex-col items-center text-center py-16 px-6 ${className}`} role="status">
      {icon || illustrations[illustration]}
      <h3 className="text-xl font-semibold text-main-text mb-2">{title}</h3>
      {description && (
        <p className="text-main-text/60 text-base max-w-md mb-6">{description}</p>
      )}
      {action && (
        <NavLink
          href={action.href}
          className={`btn-${action.variant || 'primary'} mt-2`}
        >
          {action.label}
        </NavLink>
      )}
    </div>
  );
}