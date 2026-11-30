'use client';

import { ListingPageLayout } from '@/components/ui/ListingPageLayout';
import { AnswerKeyCard } from '@/components/ui/AnswerKeyCard';
import { DEMO_ANSWER_KEYS } from '@/data/answer-keys';

const STATES = [
  { value: 'all-india', label: 'All India' },
  { value: 'andhra-pradesh', label: 'Andhra Pradesh' },
  { value: 'assam', label: 'Assam' },
  { value: 'bihar', label: 'Bihar' },
  { value: 'chhattisgarh', label: 'Chhattisgarh' },
  { value: 'gujarat', label: 'Gujarat' },
  { value: 'haryana', label: 'Haryana' },
  { value: 'karnataka', label: 'Karnataka' },
  { value: 'kerala', label: 'Kerala' },
  { value: 'madhya-pradesh', label: 'Madhya Pradesh' },
  { value: 'maharashtra', label: 'Maharashtra' },
  { value: 'odisha', label: 'Odisha' },
  { value: 'punjab', label: 'Punjab' },
  { value: 'rajasthan', label: 'Rajasthan' },
  { value: 'tamil-nadu', label: 'Tamil Nadu' },
  { value: 'telangana', label: 'Telangana' },
  { value: 'uttar-pradesh', label: 'Uttar Pradesh' },
  { value: 'west-bengal', label: 'West Bengal' },
  { value: 'delhi', label: 'Delhi' },
];

const CATEGORIES = [
  { value: 'ssc', label: 'SSC' },
  { value: 'upsc', label: 'UPSC' },
  { value: 'banking', label: 'Banking' },
  { value: 'railways', label: 'Railways' },
  { value: 'defence', label: 'Defence' },
  { value: 'police', label: 'Police' },
  { value: 'teaching', label: 'Teaching' },
  { value: 'state-psc', label: 'State PSC' },
  { value: 'psu', label: 'PSU' },
  { value: 'medical', label: 'Medical' },
];

const STATUSES = [
  { value: 'released', label: 'Released' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'challenge-open', label: 'Challenge Open' },
  { value: 'final', label: 'Final' },
];

export function AnswerKeysClient() {
  const answerKeys = DEMO_ANSWER_KEYS;

  return (
    <ListingPageLayout
      title="Answer Keys"
      description="Access official answer keys, response sheets, and question paper solutions for all major government exams. Track challenge window dates and download PDFs directly."
      breadcrumbs={[
        { label: 'Answer Keys', href: '/answer-keys' },
      ]}
      filters={{}}
      onFiltersChange={() => {}}
      filterOptions={{
        states: STATES,
        categories: CATEGORIES,
        statuses: STATUSES,
      }}
      resultsCount={answerKeys.length}
      pagination={{
        currentPage: 1,
        totalPages: 1,
        basePath: '/answer-keys',
      }}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {answerKeys.map((key) => (
          <AnswerKeyCard key={key.id} answerKey={key} />
        ))}
      </div>
    </ListingPageLayout>
  );
}