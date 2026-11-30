'use client';

import { ListingPageLayout } from '@/components/ui/ListingPageLayout';
import { JobCard } from '@/components/ui/JobCard';
import { DEMO_WFH_JOBS } from '@/data/jobs-wfh';

const JOB_TYPES = [
  { value: 'full-time', label: 'Full Time' },
  { value: 'part-time', label: 'Part Time' },
  { value: 'freelance', label: 'Freelance' },
  { value: 'contract', label: 'Contract' },
  { value: 'internship', label: 'Internship' },
];

const CATEGORIES = [
  { value: 'it-software', label: 'IT & Software' },
  { value: 'customer-support', label: 'Customer Support' },
  { value: 'content-writing', label: 'Content Writing' },
  { value: 'data-entry', label: 'Data Entry' },
  { value: 'digital-marketing', label: 'Digital Marketing' },
  { value: 'design', label: 'Design & Creative' },
  { value: 'teaching', label: 'Teaching & Tutoring' },
  { value: 'finance', label: 'Finance & Accounting' },
  { value: 'hr', label: 'Human Resources' },
  { value: 'sales', label: 'Sales & Business Development' },
];

const EXPERIENCE = [
  { value: 'fresher', label: 'Fresher (0 Years)' },
  { value: '1-3', label: '1-3 Years' },
  { value: '3-5', label: '3-5 Years' },
  { value: '5-8', label: '5-8 Years' },
  { value: '8+', label: '8+ Years' },
];

export function WFHJobsClient() {
  const jobs = DEMO_WFH_JOBS;

  return (
    <ListingPageLayout
      title="Work From Home Jobs"
      description="Discover legitimate remote work opportunities, freelance gigs, and work-from-home positions across various industries. All listings verified for authenticity."
      breadcrumbs={[
        { label: 'Jobs', href: '/jobs' },
        { label: 'Work From Home', href: '/jobs/wfh' },
      ]}
      filters={{}}
      onFiltersChange={() => {}}
      filterOptions={{
        jobTypes: JOB_TYPES,
        categories: CATEGORIES,
        // experience can be added as a filter option if needed
      }}
      resultsCount={jobs.length}
      pagination={{
        currentPage: 1,
        totalPages: 1,
        basePath: '/jobs/wfh',
      }}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} type="wfh" />
        ))}
      </div>
    </ListingPageLayout>
  );
}