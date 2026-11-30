import { Metadata } from 'next';
import { ScholarshipsClient } from './ScholarshipsClient';

export const metadata: Metadata = {
  title: 'Scholarships 2024 - Government & Private Scholarships for Students | Rojgar Alert',
  description: 'Find latest scholarships for school, college, and research students. Government schemes, merit-based, means-based, and special category scholarships with application deadlines.',
  keywords: ['scholarships', 'government scholarships', 'student scholarships', 'merit scholarship', 'means scholarship', 'scholarship schemes', 'financial aid', 'education funding'],
  openGraph: {
    title: 'Scholarships 2024 - Government & Private Scholarships for Students | Rojgar Alert',
    description: 'Find latest scholarships for school, college, and research students.',
    type: 'website',
  },
};

export default function ScholarshipsPage() {
  return <ScholarshipsClient />;
}