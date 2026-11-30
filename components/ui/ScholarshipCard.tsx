'use client';

import { Card, CardContent, CardTitle, CardDescription } from '@/components/ui/Card';
import { NavLink } from '@/components/NavLink';
import { DEMO_SCHOLARSHIPS } from '@/data/scholarships';

type ScholarshipData = typeof DEMO_SCHOLARSHIPS[0];

interface ScholarshipCardProps {
  scholarship: ScholarshipData;
}

export function ScholarshipCard({ scholarship }: ScholarshipCardProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const getCategoryBadge = (category: ScholarshipData['category']) => {
    switch (category) {
      case 'merit':
        return <span className="flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded-full bg-purple-50 text-purple-700">Merit</span>;
      case 'means':
        return <span className="flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded-full bg-green-50 text-green-700">Means</span>;
      case 'merit-cum-means':
        return <span className="flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded-full bg-blue-50 text-blue-700">Merit-cum-Means</span>;
      case 'special':
        return <span className="flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded-full bg-orange-50 text-orange-700">Special</span>;
      case 'international':
        return <span className="flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded-full bg-pink-50 text-pink-700">International</span>;
    }
  };

  return (
    <Card variant="outlined" padding="md" className="h-full flex flex-col">
      <CardContent className="space-y-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base font-semibold text-main-text line-clamp-2 flex-1">
            {scholarship.name}
          </CardTitle>
          {getCategoryBadge(scholarship.category)}
        </div>
        <CardDescription className="text-main-text/70 text-sm">{scholarship.provider}</CardDescription>
        <div className="flex flex-wrap items-center gap-3 text-xs text-main-text/60">
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{scholarship.amount}</span>
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>Last: {formatDate(scholarship.lastDate)}</span>
          </span>
        </div>
        <p className="text-xs text-main-text/50 line-clamp-2">{scholarship.targetGroup}</p>
        <div className="flex items-center justify-between pt-2 border-t border-light-grey">
          <span className="text-xs text-main-text/50">
            <span className="text-main-text/60">Posted: </span>
            {formatDate(scholarship.postedDate)}
          </span>
          <NavLink
            href={scholarship.applyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-primary-blue hover:underline focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 rounded"
          >
            Apply Now
          </NavLink>
        </div>
      </CardContent>
    </Card>
  );
}