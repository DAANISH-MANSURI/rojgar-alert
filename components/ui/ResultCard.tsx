'use client';

import { Card, CardContent, CardTitle } from '@/components/ui/Card';
import { NavLink } from '@/components/NavLink';
import { DEMO_RESULTS } from '@/data/results';

type ResultData = typeof DEMO_RESULTS[0];

interface ResultCardProps {
  result: ResultData;
}

export function ResultCard({ result }: ResultCardProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const getStatusBadge = (status: ResultData['status']) => {
    switch (status) {
      case 'declared':
        return <span className="flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded-full bg-green-50 text-green-700">Declared</span>;
      case 'upcoming':
        return <span className="flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded-full bg-light-blue text-primary-blue">Upcoming</span>;
      case 'withheld':
        return <span className="flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded-full bg-yellow-50 text-yellow-700">Withheld</span>;
    }
  };

  return (
    <Card variant="outlined" padding="md" className="h-full">
      <CardContent className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base font-semibold text-main-text line-clamp-2 flex-1">
            {result.examName}
          </CardTitle>
          {getStatusBadge(result.status)}
        </div>
        <p className="text-sm text-main-text/70 font-medium">{result.organization}</p>
        <div className="flex items-center gap-2 text-sm text-main-text/60">
          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>Exam: {formatDate(result.examDate)}</span>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-light-grey">
          <span className="text-sm font-medium text-main-text/80">
            <span className="text-main-text/60">Result Date: </span>
            {formatDate(result.resultDate)}
          </span>
          <NavLink
            href={result.resultLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-primary-blue hover:underline focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 rounded"
          >
            Check Result
          </NavLink>
        </div>
      </CardContent>
    </Card>
  );
}