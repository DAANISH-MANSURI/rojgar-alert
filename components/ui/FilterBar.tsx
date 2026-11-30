'use client';

import { useState } from 'react';

interface FilterOption {
  value: string;
  label: string;
}

type FiltersType = {
  keyword?: string;
  state?: string;
  qualification?: string;
  category?: string;
  jobType?: string;
  status?: string;
};

interface FilterBarProps {
  filters: FiltersType;
  onChange: (filters: FiltersType) => void;
  options?: {
    states?: FilterOption[];
    qualifications?: FilterOption[];
    categories?: FilterOption[];
    jobTypes?: FilterOption[];
    statuses?: FilterOption[];
  };
  className?: string;
}

export function FilterBar({
  filters,
  onChange,
  options = {},
  className = '',
}: FilterBarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleChange = (key: keyof typeof filters, value: string) => {
    onChange({ ...filters, [key]: value || undefined });
  };

  const hasActiveFilters = Object.values(filters).some((v) => v && v.length > 0);

  return (
    <div className={`filter-bar bg-white border-b border-light-grey ${className}`}>
      <div className="container-main px-4 py-3">
        {/* Mobile toggle */}
        <button
          type="button"
          className="lg:hidden w-full mb-3 flex items-center justify-between p-3 bg-light-grey rounded-md text-sm font-medium text-main-text focus:outline-none focus:ring-2 focus:ring-primary-blue"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-expanded={isMobileOpen}
          aria-controls="filter-content"
        >
          <span className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 18a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l6.414-6.414a1 1 0 00.293-.707V5a1 1 0 011-1h6a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L14.707 11.707A1 1 0 0014 12.293V17a1 1 0 01-1 1H9z" />
            </svg>
            Filters
          </span>
          <svg
            className={`w-5 h-5 transition-transform duration-200 ${isMobileOpen ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Filter content */}
        <div
          id="filter-content"
          className={`lg:hidden ${isMobileOpen ? 'block' : 'hidden'}`}
        >
          <div className="space-y-4 pt-2">
            {renderFilters()}
          </div>
        </div>

        {/* Desktop filters - always visible */}
        <div className="hidden lg:block">
          <div className="space-y-4 pt-2">
            {renderFilters()}
          </div>
        </div>

        {/* Clear filters button */}
        {hasActiveFilters && (
          <div className="lg:hidden mt-3">
            <button
              type="button"
              onClick={() => onChange({})}
              className="w-full text-sm font-medium text-primary-blue hover:underline focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 rounded"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>

      {/* Desktop clear filters */}
      {hasActiveFilters && (
        <div className="hidden lg:block px-4 pb-3">
          <button
            type="button"
            onClick={() => onChange({})}
            className="text-sm font-medium text-primary-blue hover:underline focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 rounded"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );

  function renderFilters() {
    return (
      <>
        {/* Keyword Search */}
        <div className="lg:col-span-2">
          <label htmlFor="filter-keyword" className="sr-only">
            Search by keyword
          </label>
          <input
            id="filter-keyword"
            type="search"
            placeholder="Search by title, organization..."
            value={filters.keyword || ''}
            onChange={(e) => handleChange('keyword', e.target.value)}
            className="w-full px-4 py-2.5 text-base border border-light-grey rounded-md focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent bg-white"
            aria-describedby="keyword-hint"
          />
          <p id="keyword-hint" className="sr-only">
            Enter job title, organization name, or keyword to search
          </p>
        </div>

        {/* State Filter */}
        {options.states && options.states.length > 0 && (
          <div>
            <label htmlFor="filter-state" className="block text-sm font-medium text-main-text mb-1">
              State / UT
            </label>
            <select
              id="filter-state"
              value={filters.state || ''}
              onChange={(e) => handleChange('state', e.target.value)}
              className="w-full px-4 py-2.5 text-base border border-light-grey rounded-md focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent bg-white"
            >
              <option value="">All States</option>
              {options.states.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Qualification Filter */}
        {options.qualifications && options.qualifications.length > 0 && (
          <div>
            <label htmlFor="filter-qualification" className="block text-sm font-medium text-main-text mb-1">
              Qualification
            </label>
            <select
              id="filter-qualification"
              value={filters.qualification || ''}
              onChange={(e) => handleChange('qualification', e.target.value)}
              className="w-full px-4 py-2.5 text-base border border-light-grey rounded-md focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent bg-white"
            >
              <option value="">All Qualifications</option>
              {options.qualifications.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Category Filter */}
        {options.categories && options.categories.length > 0 && (
          <div>
            <label htmlFor="filter-category" className="block text-sm font-medium text-main-text mb-1">
              Category
            </label>
            <select
              id="filter-category"
              value={filters.category || ''}
              onChange={(e) => handleChange('category', e.target.value)}
              className="w-full px-4 py-2.5 text-base border border-light-grey rounded-md focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent bg-white"
            >
              <option value="">All Categories</option>
              {options.categories.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Status Filter */}
        {options.statuses && options.statuses.length > 0 && (
          <div>
            <label htmlFor="filter-status" className="block text-sm font-medium text-main-text mb-1">
              Status
            </label>
            <select
              id="filter-status"
              value={filters.status || ''}
              onChange={(e) => handleChange('status', e.target.value)}
              className="w-full px-4 py-2.5 text-base border border-light-grey rounded-md focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent bg-white"
            >
              <option value="">All Statuses</option>
              {options.statuses.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        )}
      </>
    );
  }
}