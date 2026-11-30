import { Metadata } from 'next';
import { SyllabusClient } from './SyllabusClient';

export const metadata: Metadata = {
  title: 'Syllabus 2024 - Latest Exam Syllabus & Exam Pattern | Rojgar Alert',
  description: 'Download latest syllabus and exam patterns for government exams. Complete topic-wise syllabus for SSC, UPSC, Banking, Railways, Defence, State PSC, and more.',
  keywords: ['exam syllabus', 'government exam syllabus', 'exam pattern', 'topic wise syllabus', 'syllabus pdf', 'recruitment syllabus', 'competitive exam syllabus'],
  openGraph: {
    title: 'Syllabus 2024 - Latest Exam Syllabus & Exam Pattern | Rojgar Alert',
    description: 'Download latest syllabus and exam patterns for government exams.',
    type: 'website',
  },
};

export default function SyllabusPage() {
  return <SyllabusClient />;
}