'use client';

import { ListingPageLayout } from '@/components/ui/ListingPageLayout';
import { AdmitCardCard } from '@/components/ui/AdmitCardCard';
import { DEMO_ADMIT_CARDS } from '@/data/admit-cards';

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
  { value: 'live', label: 'Live' },
];

export function AdmitCardsClient() {
  const admitCards = DEMO_ADMIT_CARDS;

  return (
    <ListingPageLayout
      title="Admit Cards"
      description="Download admit cards and hall tickets for all major government exams. Direct links to official websites for SSC, UPSC, Banking, Railways, Defence, and State PSC exams."
      breadcrumbs={[
        { label: 'Admit Cards', href: '/admit-cards' },
      ]}
      filters={{}}
      onFiltersChange={() => {}}
      filterOptions={{
        states: STATES,
        categories: CATEGORIES,
        statuses: STATUSES,
      }}
      resultsCount={admitCards.length}
      pagination={{
        currentPage: 1,
        totalPages: 1,
        basePath: '/admit-cards',
      }}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {admitCards.map((card) => (
          <AdmitCardCard key={card.id} admitCard={card} />
        ))}
      </div>
    </ListingPageLayout>
  );
}