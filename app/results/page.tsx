import { Metadata } from 'next';
import { ResultsClient } from './ResultsClient';

export const metadata: Metadata = {
  title: 'Results 2024 - Latest Govt Exam Results & Merit Lists | Rojgar Alert',
  description: 'Check latest government exam results, merit lists, cut-off marks, and scorecards. Direct links to official results for SSC, UPSC, Banking, Railways, and State exams.',
  keywords: ['exam results', 'government exam results', 'merit list', 'cut off marks', 'scorecard', 'sarkari result', 'govt job result'],
  openGraph: {
    title: 'Results 2024 - Latest Govt Exam Results & Merit Lists | Rojgar Alert',
    description: 'Check latest government exam results, merit lists, cut-off marks, and scorecards.',
    type: 'website',
  },
};

export default function ResultsPage() {
  return <ResultsClient />;
}