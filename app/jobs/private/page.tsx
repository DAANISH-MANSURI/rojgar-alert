import { Metadata } from 'next';
import { PrivateJobsClient } from './PrivateJobsClient';

export const metadata: Metadata = {
  title: 'Private Jobs 2024 - Latest Private Sector Vacancies | Rojgar Alert',
  description: 'Find the latest private job openings across IT, banking, manufacturing, healthcare, and other sectors. Apply for full-time, part-time, and contract positions.',
  keywords: ['private jobs', 'private sector jobs', 'corporate jobs', 'company vacancies', 'IT jobs', 'private company recruitment'],
  openGraph: {
    title: 'Private Jobs 2024 - Latest Private Sector Vacancies | Rojgar Alert',
    description: 'Find the latest private job openings across IT, banking, manufacturing, healthcare, and other sectors.',
    type: 'website',
  },
};

export default function PrivateJobsPage() {
  return <PrivateJobsClient />;
}