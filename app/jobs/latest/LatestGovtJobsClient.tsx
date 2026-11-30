'use client';

import { ListingPageLayout } from '@/components/ui/ListingPageLayout';
import { JobCard } from '@/components/ui/JobCard';
import { DEMO_GOVERNMENT_JOBS } from '@/data/jobs-latest';

const STATES = [
  { value: 'all-india', label: 'All India' },
  { value: 'andhra-pradesh', label: 'Andhra Pradesh' },
  { value: 'arunachal-pradesh', label: 'Arunachal Pradesh' },
  { value: 'assam', label: 'Assam' },
  { value: 'bihar', label: 'Bihar' },
  { value: 'chhattisgarh', label: 'Chhattisgarh' },
  { value: 'goa', label: 'Goa' },
  { value: 'gujarat', label: 'Gujarat' },
  { value: 'haryana', label: 'Haryana' },
  { value: 'himachal-pradesh', label: 'Himachal Pradesh' },
  { value: 'jharkhand', label: 'Jharkhand' },
  { value: 'karnataka', label: 'Karnataka' },
  { value: 'kerala', label: 'Kerala' },
  { value: 'madhya-pradesh', label: 'Madhya Pradesh' },
  { value: 'maharashtra', label: 'Maharashtra' },
  { value: 'manipur', label: 'Manipur' },
  { value: 'meghalaya', label: 'Meghalaya' },
  { value: 'mizoram', label: 'Mizoram' },
  { value: 'nagaland', label: 'Nagaland' },
  { value: 'odisha', label: 'Odisha' },
  { value: 'punjab', label: 'Punjab' },
  { value: 'rajasthan', label: 'Rajasthan' },
  { value: 'sikkim', label: 'Sikkim' },
  { value: 'tamil-nadu', label: 'Tamil Nadu' },
  { value: 'telangana', label: 'Telangana' },
  { value: 'tripura', label: 'Tripura' },
  { value: 'uttar-pradesh', label: 'Uttar Pradesh' },
  { value: 'uttarakhand', label: 'Uttarakhand' },
  { value: 'west-bengal', label: 'West Bengal' },
  { value: 'delhi', label: 'Delhi' },
  { value: 'jammu-kashmir', label: 'Jammu & Kashmir' },
  { value: 'ladakh', label: 'Ladakh' },
  { value: 'chandigarh', label: 'Chandigarh' },
  { value: 'dadra-nagar-haveli', label: 'Dadra & Nagar Haveli' },
  { value: 'daman-diu', label: 'Daman & Diu' },
  { value: 'lakshadweep', label: 'Lakshadweep' },
  { value: 'puducherry', label: 'Puducherry' },
];

const QUALIFICATIONS = [
  { value: '10th', label: '10th Pass' },
  { value: '12th', label: '12th Pass' },
  { value: 'diploma', label: 'Diploma' },
  { value: 'graduate', label: 'Graduate' },
  { value: 'post-graduate', label: 'Post Graduate' },
  { value: 'btech', label: 'B.Tech/B.E.' },
  { value: 'mtech', label: 'M.Tech/M.E.' },
  { value: 'mba', label: 'MBA' },
  { value: 'mca', label: 'MCA' },
  { value: 'phd', label: 'PhD' },
  { value: 'ca', label: 'CA/CS/CMA' },
  { value: 'law', label: 'LLB/LLM' },
  { value: 'medical', label: 'MBBS/BDS/BAMS' },
  { value: 'nursing', label: 'Nursing/GNM/ANM' },
  { value: 'iti', label: 'ITI' },
];

const CATEGORIES = [
  { value: 'central-govt', label: 'Central Government' },
  { value: 'state-govt', label: 'State Government' },
  { value: 'psu', label: 'PSU' },
  { value: 'banking', label: 'Banking' },
  { value: 'railways', label: 'Railways' },
  { value: 'defence', label: 'Defence' },
  { value: 'police', label: 'Police' },
  { value: 'teaching', label: 'Teaching' },
  { value: 'medical', label: 'Medical' },
  { value: 'engineering', label: 'Engineering' },
  { value: 'clerical', label: 'Clerical' },
  { value: 'officer', label: 'Officer Grade' },
];

const STATUSES = [
  { value: 'active', label: 'Active' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'closing-soon', label: 'Closing Soon' },
  { value: 'closed', label: 'Closed' },
];

export function LatestGovtJobsClient() {
  const jobs = DEMO_GOVERNMENT_JOBS;

  return (
    <ListingPageLayout
      title="Latest Government Jobs"
      description="Browse the latest government job notifications, vacancies, and recruitment updates across central and state governments, PSUs, banks, railways, and more."
      breadcrumbs={[
        { label: 'Jobs', href: '/jobs' },
        { label: 'Government Jobs', href: '/jobs/latest' },
      ]}
      filters={{}}
      onFiltersChange={() => {}}
      filterOptions={{
        states: STATES,
        qualifications: QUALIFICATIONS,
        categories: CATEGORIES,
        statuses: STATUSES,
      }}
      resultsCount={jobs.length}
      pagination={{
        currentPage: 1,
        totalPages: 1,
        basePath: '/jobs/latest',
      }}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} type="government" />
        ))}
      </div>
    </ListingPageLayout>
  );
}