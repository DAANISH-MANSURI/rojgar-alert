'use client';

import { Card, CardContent, CardTitle } from '@/components/ui/Card';
import { NavLink } from '@/components/NavLink';
import { DEMO_GOVERNMENT_JOBS } from '@/data/jobs-latest';
import { DEMO_PRIVATE_JOBS } from '@/data/jobs-private';
import { DEMO_WFH_JOBS } from '@/data/jobs-wfh';

type JobType = 'government' | 'private' | 'wfh';
type JobData = typeof DEMO_GOVERNMENT_JOBS[0] | typeof DEMO_PRIVATE_JOBS[0] | typeof DEMO_WFH_JOBS[0];

interface JobCardProps {
  job: JobData;
  type: JobType;
}

export function JobCard({ job, type }: JobCardProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <Card variant="outlined" padding="md" className="h-full">
      <CardContent className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base font-semibold text-main-text line-clamp-2 flex-1">
            {job.title}
          </CardTitle>
          <span className="flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded-full bg-light-blue text-primary-blue">
            {type === 'government' ? 'Govt Job' : type === 'private' ? 'Private Job' : 'WFH Job'}
          </span>
        </div>
        <p className="text-sm text-main-text/70 font-medium">{job.organization}</p>
        <div className="flex flex-wrap items-center gap-3 text-xs text-main-text/60">
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            {job.qualification}
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {job.location}
          </span>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-light-grey">
          <span className="text-sm font-medium text-main-text/80">
            <span className="text-main-text/60">Last Date: </span>
            {formatDate(job.lastDate)}
          </span>
          <NavLink
            href={`/jobs/${type === 'government' ? 'latest' : type === 'private' ? 'private' : 'wfh'}`}
            className="text-sm font-medium text-primary-blue hover:underline focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 rounded"
          >
            View Details
          </NavLink>
        </div>
      </CardContent>
    </Card>
  );
}