import { Metadata } from 'next';
import { LatestGovtJobsClient } from './LatestGovtJobsClient';

export const metadata: Metadata = {
  title: 'Latest Government Jobs 2024 - Sarkari Naukri | Rojgar Alert',
  description: 'Find the latest government job notifications, vacancies, and recruitment updates for 2024. Browse central and state government jobs across all departments.',
  keywords: ['government jobs', 'sarkari naukri', 'latest govt jobs', 'government vacancies', 'central government jobs', 'state government jobs'],
  openGraph: {
    title: 'Latest Government Jobs 2024 - Sarkari Naukri | Rojgar Alert',
    description: 'Find the latest government job notifications, vacancies, and recruitment updates for 2024.',
    type: 'website',
  },
};

export default function LatestGovtJobsPage() {
  return <LatestGovtJobsClient />;
}