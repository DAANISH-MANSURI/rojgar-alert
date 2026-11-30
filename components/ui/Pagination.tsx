'use client';

import { NavLink } from '@/components/NavLink';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
  className?: string;
  showPageSize?: boolean;
  pageSize?: number;
  onPageSizeChange?: (size: number) => void;
}

export function Pagination({
  currentPage,
  totalPages,
  basePath,
  className = '',
  showPageSize = false,
  pageSize = 10,
  onPageSizeChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = getPageNumbers(currentPage, totalPages);

  return (
    <nav
      className={`pagination flex items-center justify-center gap-2 py-6 ${className}`}
      aria-label="Pagination"
    >
      {/* Page size selector */}
      {showPageSize && onPageSizeChange && (
        <div className="flex items-center gap-2 text-sm text-main-text/70">
          <span>Show</span>
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="px-3 py-1.5 text-sm border border-light-grey rounded-md focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent bg-white"
            aria-label="Results per page"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
          <span>per page</span>
        </div>
      )}

      {/* Previous button */}
      <NavLink
        href={currentPage > 1 ? `${basePath}?page=${currentPage - 1}` : '#'}
        className={`pagination-btn flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 ${
          currentPage > 1
            ? 'text-main-text bg-white border border-light-grey hover:bg-light-grey'
            : 'text-main-text/30 bg-light-grey border border-light-grey cursor-not-allowed pointer-events-none'
        }`}
        aria-label="Previous page"
        aria-disabled={currentPage <= 1}
        tabIndex={currentPage > 1 ? 0 : -1}
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        <span>Previous</span>
      </NavLink>

      {/* Page numbers */}
      <div className="flex items-center gap-1" role="navigation" aria-label="Page numbers">
        {pages.map((page, index) => {
          if (page === 'ellipsis') {
            return (
              <span
                key={`ellipsis-${index}`}
                className="px-2 py-2 text-sm text-main-text/50"
                aria-hidden="true"
              >
                …
              </span>
            );
          }

          const pageNum = page as number;
          const isActive = pageNum === currentPage;

          return (
            <NavLink
              key={pageNum}
              href={`${basePath}?page=${pageNum}`}
              className={`pagination-btn flex items-center justify-center min-w-[40px] h-10 px-3 py-2 text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 ${
                isActive
                  ? 'bg-primary-blue text-white'
                  : 'text-main-text bg-white border border-light-grey hover:bg-light-grey'
              }`}
              aria-label={`Page ${pageNum}`}
              aria-current={isActive ? 'page' : undefined}
            >
              {pageNum}
            </NavLink>
          );
        })}
      </div>

      {/* Next button */}
      <NavLink
        href={currentPage < totalPages ? `${basePath}?page=${currentPage + 1}` : '#'}
        className={`pagination-btn flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 ${
          currentPage < totalPages
            ? 'text-main-text bg-white border border-light-grey hover:bg-light-grey'
            : 'text-main-text/30 bg-light-grey border border-light-grey cursor-not-allowed pointer-events-none'
        }`}
        aria-label="Next page"
        aria-disabled={currentPage >= totalPages}
        tabIndex={currentPage < totalPages ? 0 : -1}
      >
        <span>Next</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </NavLink>

      {/* Page info */}
      <div className="hidden sm:flex items-center px-3 text-sm text-main-text/60" aria-live="polite">
        Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
      </div>
    </nav>
  );
}

function getPageNumbers(currentPage: number, totalPages: number): (number | 'ellipsis')[] {
  const pages: (number | 'ellipsis')[] = [];
  const maxVisible = 5;

  if (totalPages <= maxVisible + 2) {
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
    return pages;
  }

  const halfVisible = Math.floor(maxVisible / 2);
  let start = Math.max(1, currentPage - halfVisible);
  let end = Math.min(totalPages, start + maxVisible - 1);

  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1);
  }

  pages.push(1);

  if (start > 2) {
    pages.push('ellipsis');
  } else if (start === 2) {
    pages.push(2);
  }

  for (let i = start; i <= end; i++) {
    if (i !== 1 && i !== totalPages) {
      pages.push(i);
    }
  }

  if (end < totalPages - 1) {
    pages.push('ellipsis');
  } else if (end === totalPages - 1) {
    pages.push(totalPages);
  }

  if (totalPages > 1) {
    pages.push(totalPages);
  }

  return pages;
}