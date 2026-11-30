'use client';

import { ListingPageLayout } from '@/components/ui/ListingPageLayout';
import { ResultCard } from '@/components/ui/ResultCard';
import { DEMO_RESULTS } from '@/data/results';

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
  { value: 'declared', label: 'Declared' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'withheld', label: 'Withheld' },
];

export function ResultsClient() {
  const results = DEMO_RESULTS;

  return (
    <ListingPageLayout
      title="Results"
      description="Check the latest government exam results, merit lists, cut-off marks, and scorecards. Official result links for all major recruitment exams."
      breadcrumbs={[
        { label: 'Results', href: '/results' },
      ]}
      filters={{}}
      onFiltersChange={() => {}}
      filterOptions={{
        states: STATES,
        categories: CATEGORIES,
        statuses: STATUSES,
      }}
      resultsCount={results.length}
      pagination={{
        currentPage: 1,
        totalPages: 1,
        basePath: '/results',
      }}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {results.map((result) => (
          <ResultCard key={result.id} result={result} />
        ))}
      </div>
    </ListingPageLayout>
  );
}