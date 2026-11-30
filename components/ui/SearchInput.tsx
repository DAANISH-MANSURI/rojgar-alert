'use client';

import { useState, useRef, useEffect, KeyboardEvent } from 'react';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: (value: string) => void;
  placeholder?: string;
  className?: string;
  autoFocus?: boolean;
  showSuggestions?: boolean;
  suggestions?: string[];
  onSuggestionClick?: (suggestion: string) => void;
  debounceMs?: number;
}

export function SearchInput({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search...',
  className = '',
  autoFocus = false,
  showSuggestions = false,
  suggestions = [],
  onSuggestionClick,
  debounceMs = 300,
}: SearchInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [showSuggestionsList, setShowSuggestionsList] = useState(false);
  const [debouncedValue, setDebouncedValue] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  // Handle debounced value
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, debounceMs);
    return () => clearTimeout(timer);
  }, [value, debounceMs]);

  // Auto-focus on mount
  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setShowSuggestionsList(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      onSubmit?.(value);
      setShowSuggestionsList(false);
    } else if (event.key === 'Escape') {
      setShowSuggestionsList(false);
      inputRef.current?.blur();
    } else if (event.key === 'ArrowDown' && showSuggestions && suggestions.length > 0) {
      event.preventDefault();
      setShowSuggestionsList(true);
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
    if (showSuggestions && suggestions.length > 0) {
      setShowSuggestionsList(true);
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    // Delay to allow suggestion click
    setTimeout(() => setShowSuggestionsList(false), 200);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
    if (showSuggestions && suggestions.length > 0) {
      setShowSuggestionsList(true);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    onChange(suggestion);
    onSuggestionClick?.(suggestion);
    onSubmit?.(suggestion);
    setShowSuggestionsList(false);
    inputRef.current?.focus();
  };

  const filteredSuggestions = suggestions.filter((s) =>
    s.toLowerCase().includes(value.toLowerCase())
  );

  return (
    <div
      ref={suggestionsRef}
      className={`search-input relative w-full ${className}`}
    >
      <label htmlFor="search-input" className="sr-only">
        Search
      </label>
      <div className="relative">
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-main-text/40 pointer-events-none"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          ref={inputRef}
          id="search-input"
          type="search"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          className={`w-full pl-12 pr-4 py-3 text-base border rounded-lg bg-white transition-all duration-200 focus:outline-none ${
            isFocused
              ? 'border-primary-blue ring-2 ring-primary-blue/20'
              : 'border-light-grey hover:border-main-text/30'
          }`}
          autoComplete="off"
          aria-autocomplete={showSuggestions ? 'list' : 'none'}
          aria-controls={showSuggestions && showSuggestionsList && filteredSuggestions.length > 0 ? 'search-suggestions' : undefined}
          aria-expanded={showSuggestions && showSuggestionsList && filteredSuggestions.length > 0}
          role="combobox"
        />
        {value && (
          <button
            type="button"
            onClick={() => {
              onChange('');
              onSubmit?.('');
              inputRef.current?.focus();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-main-text/40 hover:text-main-text focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 rounded"
            aria-label="Clear search"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Suggestions dropdown */}
      {showSuggestions && showSuggestionsList && filteredSuggestions.length > 0 && (
        <ul
          id="search-suggestions"
          className="absolute top-full left-0 right-0 mt-1 bg-white border border-light-grey rounded-lg shadow-lg max-h-60 overflow-auto z-50"
          role="listbox"
          aria-label="Search suggestions"
        >
          {filteredSuggestions.map((suggestion, index) => (
            <li
              key={suggestion}
              onClick={() => handleSuggestionClick(suggestion)}
              onMouseEnter={() => {
                // Could add keyboard navigation highlight here
              }}
              className="px-4 py-3 text-base text-main-text hover:bg-light-grey cursor-pointer focus:outline-none focus:bg-light-grey"
              role="option"
              aria-selected={false}
            >
              {suggestion}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// SearchInput with built-in debounced submission
interface SearchInputWithSubmitProps extends Omit<SearchInputProps, 'onChange'> {
  onSearch: (value: string) => void;
  debounceMs?: number;
}

export function SearchInputWithSubmit({
  value,
  onSearch,
  placeholder = 'Search...',
  className = '',
  autoFocus = false,
  debounceMs = 500,
}: SearchInputWithSubmitProps) {
  const [internalValue, setInternalValue] = useState(value);

  useEffect(() => {
    setInternalValue(value);
  }, [value]);

  const handleChange = (newValue: string) => {
    setInternalValue(newValue);
  };

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(internalValue);
    }, debounceMs);
    return () => clearTimeout(timer);
  }, [internalValue, onSearch, debounceMs]);

  return (
    <SearchInput
      value={internalValue}
      onChange={handleChange}
      placeholder={placeholder}
      className={className}
      autoFocus={autoFocus}
    />
  );
}