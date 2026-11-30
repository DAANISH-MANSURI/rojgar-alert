import { Metadata } from 'next';
import { WFHJobsClient } from './WFHJobsClient';

export const metadata: Metadata = {
  title: 'Work From Home Jobs 2024 - Remote Jobs & WFH Opportunities | Rojgar Alert',
  description: 'Find legitimate work from home jobs, remote positions, and freelance opportunities. Browse verified WFH jobs across IT, customer support, writing, data entry, and more.',
  keywords: ['work from home jobs', 'remote jobs', 'WFH jobs', 'online jobs', 'freelance jobs', 'telecommute jobs', 'home based jobs'],
  openGraph: {
    title: 'Work From Home Jobs 2024 - Remote Jobs & WFH Opportunities | Rojgar Alert',
    description: 'Find legitimate work from home jobs, remote positions, and freelance opportunities.',
    type: 'website',
  },
};

export default function WFHJobsPage() {
  return <WFHJobsClient />;
}