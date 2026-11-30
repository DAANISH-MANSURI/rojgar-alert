import { Metadata } from 'next';
import { AnswerKeysClient } from './AnswerKeysClient';

export const metadata: Metadata = {
  title: 'Answer Keys 2024 - Official Exam Answer Keys & Solutions | Rojgar Alert',
  description: 'Download official answer keys, response sheets, and question paper solutions for government exams. Challenge window dates and direct PDF links.',
  keywords: ['answer key', 'exam answer key', 'official answer key', 'response sheet', 'question paper solution', 'answer key challenge', 'provisional answer key'],
  openGraph: {
    title: 'Answer Keys 2024 - Official Exam Answer Keys & Solutions | Rojgar Alert',
    description: 'Download official answer keys, response sheets, and question paper solutions for government exams.',
    type: 'website',
  },
};

export default function AnswerKeysPage() {
  return <AnswerKeysClient />;
}