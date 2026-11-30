import { Metadata } from 'next';
import { AdmitCardsClient } from './AdmitCardsClient';

export const metadata: Metadata = {
  title: 'Admit Cards 2024 - Download Hall Tickets for Govt Exams | Rojgar Alert',
  description: 'Download latest admit cards and hall tickets for government exams, bank exams, railway exams, SSC, UPSC, and state PSC exams. Direct official links.',
  keywords: ['admit card', 'hall ticket', 'exam admit card', 'government exam hall ticket', 'download admit card', 'call letter'],
  openGraph: {
    title: 'Admit Cards 2024 - Download Hall Tickets for Govt Exams | Rojgar Alert',
    description: 'Download latest admit cards and hall tickets for government exams, bank exams, railway exams, SSC, UPSC, and state PSC exams.',
    type: 'website',
  },
};

export default function AdmitCardsPage() {
  return <AdmitCardsClient />;
}