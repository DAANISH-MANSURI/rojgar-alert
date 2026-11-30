'use client';

import { Card, CardContent, CardTitle } from '@/components/ui/Card';
import { NavLink } from '@/components/NavLink';
import { DEMO_ANSWER_KEYS } from '@/data/answer-keys';

type AnswerKeyData = typeof DEMO_ANSWER_KEYS[0];

interface AnswerKeyCardProps {
  answerKey: AnswerKeyData;
}

export function AnswerKeyCard({ answerKey }: AnswerKeyCardProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const getStatusBadge = (status: AnswerKeyData['status']) => {
    switch (status) {
      case 'released':
        return <span className="flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded-full bg-green-50 text-green-700">Released</span>;
      case 'upcoming':
        return <span className="flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded-full bg-light-blue text-primary-blue">Upcoming</span>;
      case 'challenge-open':
        return <span className="flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded-full bg-yellow-50 text-yellow-700">Challenge Open</span>;
      case 'final':
        return <span className="flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded-full bg-purple-50 text-purple-700">Final</span>;
    }
  };

  return (
    <Card variant="outlined" padding="md" className="h-full">
      <CardContent className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base font-semibold text-main-text line-clamp-2 flex-1">
            {answerKey.examName}
          </CardTitle>
          {getStatusBadge(answerKey.status)}
        </div>
        <p className="text-sm text-main-text/70 font-medium">{answerKey.organization}</p>
        <div className="flex flex-wrap items-center gap-3 text-xs text-main-text/60">
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>Exam: {formatDate(answerKey.examDate)}</span>
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <span>Key: {formatDate(answerKey.answerKeyReleaseDate)}</span>
          </span>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-light-grey">
          <span className="text-sm font-medium text-main-text/80">
            <span className="text-main-text/60">Challenge Till: </span>
            {formatDate(answerKey.lastDateToChallenge)}
          </span>
          <NavLink
            href={answerKey.answerKeyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-primary-blue hover:underline focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 rounded"
          >
            View Key
          </NavLink>
        </div>
      </CardContent>
    </Card>
  );
}