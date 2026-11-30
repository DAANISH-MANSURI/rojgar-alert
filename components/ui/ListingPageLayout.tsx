'use client';

import { ReactNode } from 'react';
import { FilterBar } from '@/components/ui/FilterBar';
import { Pagination } from '@/components/ui/Pagination';
import { EmptyState } from '@/components/ui/EmptyState';
import { Container } from '@/components/ui/Container';

type ListingFilters = {
  keyword?: string;
  state?: string;
  qualification?: string;
  category?: string;
  jobType?: string;
  status?: string;
};

interface ListingPageLayoutProps {
  children: ReactNode;
  title: string;
  description?: string;
  breadcrumbs?: Array<{ label: string; href: string }>;
  filters?: ListingFilters;
  onFiltersChange?: (filters: ListingFilters) => void;
  filterOptions?: {
    states?: Array<{ value: string; label: string }>;
    qualifications?: Array<{ value: string; label: string }>;
    categories?: Array<{ value: string; label: string }>;
    jobTypes?: Array<{ value: string; label: string }>;
    statuses?: Array<{ value: string; label: string }>;
  };
  pagination?: {
    currentPage: number;
    totalPages: number;
    basePath: string;
    showPageSize?: boolean;
    pageSize?: number;
    onPageSizeChange?: (size: number) => void;
  };
  resultsCount?: number;
  isLoading?: boolean;
  emptyState?: {
    title: string;
    description?: string;
    illustration?: 'jobs' | 'search' | 'filter' | 'bookmark' | 'bell' | 'calendar';
    action?: { label: string; href: string; variant?: 'primary' | 'secondary' | 'ghost' };
  };
  sidebar?: ReactNode;
  className?: string;
}

export function ListingPageLayout({
  children,
  title,
  description,
  breadcrumbs,
  filters,
  onFiltersChange,
  filterOptions,
  pagination,
  resultsCount,
  isLoading = false,
  emptyState,
  sidebar,
  className = '',
}: ListingPageLayoutProps) {
  const hasFilters = filterOptions &&
    (filterOptions.states?.length ||
      filterOptions.qualifications?.length ||
      filterOptions.categories?.length ||
      filterOptions.jobTypes?.length ||
      filterOptions.statuses?.length);

  return (
    <div className={`listing-page-layout min-h-screen bg-light-grey ${className}`}>
      {/* Breadcrumb */}
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav
          className="breadcrumb container-main px-4 py-4"
          aria-label="Breadcrumb"
        >
          <ol className="flex items-center gap-2 text-sm">
            <li>
              <a
                href="/"
                className="text-main-text/60 hover:text-primary-blue transition-colors focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 rounded"
              >
                Home
              </a>
            </li>
            {breadcrumbs.map((crumb, index) => (
              <li key={crumb.href} className="flex items-center gap-2">
                <svg className="w-4 h-4 text-main-text/40 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                {index === breadcrumbs.length - 1 ? (
                  <span className="text-main-text font-medium" aria-current="page">
                    {crumb.label}
                  </span>
                ) : (
                  <a
                    href={crumb.href}
                    className="text-main-text/60 hover:text-primary-blue transition-colors focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 rounded"
                  >
                    {crumb.label}
                  </a>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}

      {/* Page Header */}
      <header className="page-header bg-white border-b border-light-grey">
        <div className="container-main px-4 py-6 sm:py-8">
          <div className="max-w-4xl">
            <h1 className="text-2xl sm:text-3xl font-bold text-main-text mb-2">
              {title}
            </h1>
            {description && (
              <p className="text-main-text/70 text-base sm:text-lg max-w-2xl">
                {description}
              </p>
            )}
            {resultsCount !== undefined && !isLoading && (
              <p className="mt-3 text-sm text-main-text/60" aria-live="polite">
                Showing <strong>{resultsCount}</strong> result{resultsCount !== 1 ? 's' : ''}
                {pagination && pagination.totalPages > 1 && (
                  <> on page <strong>{pagination.currentPage}</strong> of <strong>{pagination.totalPages}</strong> </>
                )}
              </p>
            )}
          </div>
        </div>
      </header>

      <main className="page-main container-main px-4 py-6 sm:py-8" id="main-content">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Filters */}
          {hasFilters && onFiltersChange && filters && (
            <aside className="lg:w-64 flex-shrink-0" aria-label="Filters">
              <FilterBar
                filters={filters}
                onChange={onFiltersChange}
                options={filterOptions}
                className="sticky top-24"
              />
            </aside>
          )}

          {/* Custom Sidebar */}
          {sidebar && (
            <aside className="lg:w-64 flex-shrink-0">
              {sidebar}
            </aside>
          )}

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" aria-busy="true" aria-label="Loading results">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="card border bg-white p-6 h-full space-y-4">
                      <div className="h-4 bg-light-grey rounded w-3/4" />
                      <div className="h-4 bg-light-grey rounded w-1/2" />
                      <div className="h-4 bg-light-grey rounded w-full" />
                      <div className="h-4 bg-light-grey rounded w-2/3" />
                      <div className="h-4 bg-light-grey rounded w-1/3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : children ? (
              <>
                {children}
                {/* Pagination */}
                {pagination && pagination.totalPages > 1 && (
                  <Pagination
                    currentPage={pagination.currentPage}
                    totalPages={pagination.totalPages}
                    basePath={pagination.basePath}
                    showPageSize={pagination.showPageSize}
                    pageSize={pagination.pageSize}
                    onPageSizeChange={pagination.onPageSizeChange}
                  />
                )}
              </>
            ) : emptyState ? (
              <EmptyState
                title={emptyState.title}
                description={emptyState.description}
                illustration={emptyState.illustration}
                action={emptyState.action}
              />
            ) : (
              <EmptyState
                title="No results found"
                description="Try adjusting your search or filters to find what you're looking for."
                illustration="search"
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}