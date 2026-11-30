'use client';

import { ListingPageLayout } from '@/components/ui/ListingPageLayout';
import { ScholarshipCard } from '@/components/ui/ScholarshipCard';
import { DEMO_SCHOLARSHIPS } from '@/data/scholarships';

const CATEGORIES = [
  { value: 'merit', label: 'Merit Based' },
  { value: 'means', label: 'Means Based' },
  { value: 'merit-cum-means', label: 'Merit-cum-Means' },
  { value: 'special', label: 'Special Category' },
  { value: 'international', label: 'International' },
];

const TARGET_GROUPS = [
  { value: 'school', label: 'School Students' },
  { value: 'undergraduate', label: 'Undergraduate' },
  { value: 'postgraduate', label: 'Postgraduate' },
  { value: 'phd', label: 'PhD/Research' },
  { value: 'minority', label: 'Minority' },
  { value: 'sc-st', label: 'SC/ST' },
  { value: 'obc', label: 'OBC' },
  { value: 'ews', label: 'EWS' },
  { value: 'girls', label: 'Girls/Women' },
  { value: 'disabled', label: 'Persons with Disabilities' },
];

const PROVIDERS = [
  { value: 'central-govt', label: 'Central Government' },
  { value: 'state-govt', label: 'State Government' },
  { value: 'ugc', label: 'UGC/AICTE' },
  { value: 'private', label: 'Private/NGO' },
  { value: 'international', label: 'International' },
];

export function ScholarshipsClient() {
  const scholarships = DEMO_SCHOLARSHIPS;

  return (
    <ListingPageLayout
      title="Scholarships"
      description="Discover government and private scholarships for students at all levels. Merit-based, means-based, and special category schemes with direct application links and deadlines."
      breadcrumbs={[
        { label: 'Scholarships', href: '/scholarships' },
      ]}
      filters={{}}
      onFiltersChange={() => {}}
      filterOptions={{
        categories: CATEGORIES,
        // targetGroups and providers could be added as filter options
      }}
      resultsCount={scholarships.length}
      pagination={{
        currentPage: 1,
        totalPages: 1,
        basePath: '/scholarships',
      }}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {scholarships.map((scholarship) => (
          <ScholarshipCard key={scholarship.id} scholarship={scholarship} />
        ))}
      </div>
    </ListingPageLayout>
  );
}