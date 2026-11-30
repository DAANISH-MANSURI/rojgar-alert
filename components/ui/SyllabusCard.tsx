'use client';

import { Card, CardContent, CardTitle, CardDescription } from '@/components/ui/Card';
import { NavLink } from '@/components/NavLink';
import { DEMO_SYLLABUS } from '@/data/syllabus';

type SyllabusData = typeof DEMO_SYLLABUS[0];

interface SyllabusCardProps {
  syllabus: SyllabusData;
}

export function SyllabusCard({ syllabus }: SyllabusCardProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <Card variant="outlined" padding="md" className="h-full flex flex-col">
      <CardContent className="space-y-3 flex-1">
        <CardTitle className="text-base font-semibold text-main-text line-clamp-2">
          {syllabus.examName}
        </CardTitle>
        <CardDescription className="text-main-text/70 text-sm">{syllabus.organization}</CardDescription>
        <div className="flex items-start gap-2 text-sm text-main-text/60">
          <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
          </svg>
          <span className="font-medium flex-shrink-0">Subjects: </span>
          <span className="text-main-text/70 break-words min-w-0 flex-1">{syllabus.subjects.join(', ')}</span>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-light-grey">
          <span className="text-xs text-main-text/50">
            <span className="text-main-text/60">Posted: </span>
            {formatDate(syllabus.postedDate)}
          </span>
          <NavLink
            href={syllabus.syllabusLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-primary-blue hover:underline focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 rounded"
          >
            View Syllabus
          </NavLink>
        </div>
      </CardContent>
    </Card>
  );
}