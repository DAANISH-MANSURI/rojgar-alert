'use client';

import { ListingPageLayout } from '@/components/ui/ListingPageLayout';
import { JobCard } from '@/components/ui/JobCard';
import { DEMO_PRIVATE_JOBS } from '@/data/jobs-private';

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
  { value: 'chandigarh', label: 'Chandigarh' },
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
  { value: 'ca', label: 'CA/CS/CMA' },
];

const JOB_TYPES = [
  { value: 'full-time', label: 'Full Time' },
  { value: 'part-time', label: 'Part Time' },
  { value: 'contract', label: 'Contract' },
  { value: 'internship', label: 'Internship' },
  { value: 'freelance', label: 'Freelance' },
];

const STATUSES = [
  { value: 'active', label: 'Active' },
  { value: 'urgent', label: 'Urgent' },
  { value: 'featured', label: 'Featured' },
  { value: 'closed', label: 'Closed' },
];

export function PrivateJobsClient() {
  const jobs = DEMO_PRIVATE_JOBS;

  return (
    <ListingPageLayout
      title="Private Jobs"
      description="Explore the latest private sector job openings across top companies, startups, and MNCs. Filter by location, qualification, job type, and more."
      breadcrumbs={[
        { label: 'Jobs', href: '/jobs' },
        { label: 'Private Jobs', href: '/jobs/private' },
      ]}
      filters={{}}
      onFiltersChange={() => {}}
      filterOptions={{
        states: STATES,
        qualifications: QUALIFICATIONS,
        jobTypes: JOB_TYPES,
        statuses: STATUSES,
      }}
      resultsCount={jobs.length}
      pagination={{
        currentPage: 1,
        totalPages: 1,
        basePath: '/jobs/private',
      }}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} type="private" />
        ))}
      </div>
    </ListingPageLayout>
  );
}