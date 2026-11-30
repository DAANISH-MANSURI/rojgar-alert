'use client';

import { ListingPageLayout } from '@/components/ui/ListingPageLayout';
import { SyllabusCard } from '@/components/ui/SyllabusCard';
import { DEMO_SYLLABUS } from '@/data/syllabus';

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
  { value: 'engineering', label: 'Engineering' },
];

export function SyllabusClient() {
  const syllabus = DEMO_SYLLABUS;

  return (
    <ListingPageLayout
      title="Syllabus"
      description="Access complete exam syllabus and patterns for all major government recruitment exams. Topic-wise breakdown with official PDF download links."
      breadcrumbs={[
        { label: 'Syllabus', href: '/syllabus' },
      ]}
      filters={{}}
      onFiltersChange={() => {}}
      filterOptions={{
        categories: CATEGORIES,
      }}
      resultsCount={syllabus.length}
      pagination={{
        currentPage: 1,
        totalPages: 1,
        basePath: '/syllabus',
      }}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {syllabus.map((item) => (
          <SyllabusCard key={item.id} syllabus={item} />
        ))}
      </div>
    </ListingPageLayout>
  );
}