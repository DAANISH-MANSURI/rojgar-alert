import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card';
import { NavLink } from '@/components/NavLink';

const quickCategories = [
  { label: 'Latest Government Jobs', href: '/jobs/latest', icon: 'government' },
  { label: 'Private Jobs', href: '/jobs/private', icon: 'briefcase' },
  { label: 'Work From Home', href: '/jobs/wfh', icon: 'home' },
  { label: 'Admit Cards', href: '/admit-cards', icon: 'card' },
  { label: 'Results', href: '/results', icon: 'results' },
  { label: 'Answer Keys', href: '/answer-keys', icon: 'key' },
  { label: 'Syllabus', href: '/syllabus', icon: 'syllabus' },
  { label: 'Scholarships', href: '/scholarships', icon: 'scholarship' },
];

const govtJobs = [
  {
    title: 'SSC Combined Graduate Level (CGL) Examination 2024',
    organization: 'Staff Selection Commission',
    qualification: 'Graduation',
    location: 'All India',
    lastDate: '2025-01-15',
    type: 'government',
  },
  {
    title: 'IBPS PO/MT XIV Recruitment 2024',
    organization: 'Institute of Banking Personnel Selection',
    qualification: 'Graduation',
    location: 'All India',
    lastDate: '2025-01-10',
    type: 'government',
  },
  {
    title: 'UPSC Civil Services Examination 2024',
    organization: 'Union Public Service Commission',
    qualification: 'Graduation',
    location: 'All India',
    lastDate: '2025-02-01',
    type: 'government',
  },
  {
    title: 'RRB NTPC Graduate Posts 2024',
    organization: 'Railway Recruitment Board',
    qualification: 'Graduation',
    location: 'All India',
    lastDate: '2025-01-20',
    type: 'government',
  },
];

const privateJobs = [
  {
    title: 'Software Development Engineer - Backend',
    organization: 'Tech Solutions Pvt Ltd',
    qualification: 'B.Tech/B.E. in CS/IT',
    location: 'Bangalore, Hyderabad, Pune',
    lastDate: '2025-01-31',
    type: 'private',
  },
  {
    title: 'Digital Marketing Executive',
    organization: 'Growth Media Agency',
    qualification: 'Any Graduate',
    location: 'Mumbai, Delhi, Remote',
    lastDate: '2025-01-25',
    type: 'private',
  },
  {
    title: 'Business Analyst',
    organization: 'FinServe Consulting',
    qualification: 'MBA/PGDM',
    location: 'Gurgaon, Bangalore',
    lastDate: '2025-02-10',
    type: 'private',
  },
  {
    title: 'Content Writer - Hindi & English',
    organization: 'EduTech Learning',
    qualification: 'BA/MA in Journalism/Mass Comm',
    location: 'Remote / Work From Home',
    lastDate: '2025-01-28',
    type: 'private',
  },
];

const browseJobsCategories = [
  {
    title: 'State-wise Jobs',
    description: 'Browse jobs by your state or UT',
    href: '/jobs/state-wise',
    count: '28 States & 8 UTs',
  },
  {
    title: 'Qualification-wise Jobs',
    description: 'Find jobs matching your education',
    href: '/jobs/qualification-wise',
    count: '10+ Categories',
  },
  {
    title: 'Department-wise Jobs',
    description: 'Explore jobs by government department',
    href: '/jobs/department-wise',
    count: '50+ Departments',
  },
];

const upcomingExams = [
  {
    exam: 'SSC CGL Tier-I 2024',
    date: 'February 2025',
    organization: 'SSC',
    status: 'Upcoming',
  },
  {
    exam: 'IBPS PO Mains 2024',
    date: 'January 2025',
    organization: 'IBPS',
    status: 'Upcoming',
  },
  {
    exam: 'UPSC Prelims 2025',
    date: 'May 2025',
    organization: 'UPSC',
    status: 'Upcoming',
  },
  {
    exam: 'RRB Group D CBT 2024',
    date: 'March 2025',
    organization: 'RRB',
    status: 'Upcoming',
  },
];

const latestResults = [
  {
    title: 'SSC CHSL Tier-I Result 2024',
    organization: 'Staff Selection Commission',
    date: '2024-12-15',
    status: 'Declared',
  },
  {
    title: 'IBPS Clerk Mains Result 2024',
    organization: 'Institute of Banking Personnel Selection',
    date: '2024-12-10',
    status: 'Declared',
  },
  {
    title: 'UPSC CAPF AC Result 2024',
    organization: 'Union Public Service Commission',
    date: '2024-12-20',
    status: 'Declared',
  },
  {
    title: 'RRB NTPC CBT-1 Result 2024',
    organization: 'Railway Recruitment Board',
    date: '2024-12-25',
    status: 'Declared',
  },
];

const careerGuides = [
  {
    title: 'How to Prepare for SSC CGL: Complete Strategy',
    description: 'Step-by-step preparation guide with booklist, timetable, and tips from toppers.',
    href: '/career-guides/ssc-cgl-preparation',
    readTime: '12 min read',
  },
  {
    title: 'Resume Writing Tips for Fresh Graduates',
    description: 'Create a professional resume that stands out. Templates and examples included.',
    href: '/career-guides/resume-writing-tips',
    readTime: '8 min read',
  },
  {
    title: 'Government vs Private Jobs: Which is Right for You?',
    description: 'Compare salary, benefits, work-life balance, and career growth in both sectors.',
    href: '/career-guides/govt-vs-private-jobs',
    readTime: '10 min read',
  },
  {
    title: 'Interview Preparation: Common Questions & Answers',
    description: 'Master the most frequently asked interview questions for government and private jobs.',
    href: '/career-guides/interview-preparation',
    readTime: '15 min read',
  },
];

function CategoryIcon({ name }: { name: string }) {
  const icons: Record<string, React.ReactNode> = {
    government: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    briefcase: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    home: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    card: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
    results: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    key: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
      </svg>
    ),
    syllabus: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
      </svg>
    ),
    scholarship: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  };
  return icons[name] || icons.government;
}

function JobCard({ job }: { job: typeof govtJobs[0] }) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <Card variant="outlined" padding="md" className="h-full">
      <CardContent className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base font-semibold text-main-text line-clamp-2 flex-1">
            {job.title}
          </CardTitle>
          <span className="flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded-full bg-light-blue text-primary-blue">
            {job.type === 'government' ? 'Govt Job' : 'Private Job'}
          </span>
        </div>
        <p className="text-sm text-main-text/70 font-medium">{job.organization}</p>
        <div className="flex flex-wrap items-center gap-3 text-xs text-main-text/60">
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            {job.qualification}
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {job.location}
          </span>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-light-grey">
          <span className="text-sm font-medium text-main-text/80">
            <span className="text-main-text/60">Last Date: </span>
            {formatDate(job.lastDate)}
          </span>
          <NavLink
            href={`/jobs/${job.type === 'government' ? 'latest' : 'private'}`}
            className="text-sm font-medium text-primary-blue hover:underline focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 rounded"
          >
            View Details
          </NavLink>
        </div>
      </CardContent>
    </Card>
  );
}

function BrowseCategoryCard({ item }: { item: typeof browseJobsCategories[0] }) {
  return (
    <Card variant="outlined" padding="lg" className="h-full text-center">
      <CardContent className="space-y-3">
        <div className="w-12 h-12 mx-auto bg-light-blue rounded-full flex items-center justify-center text-primary-blue">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <CardTitle className="text-lg font-semibold text-main-text">{item.title}</CardTitle>
        <CardDescription className="text-main-text/70">{item.description}</CardDescription>
        <p className="text-xs text-main-text/50">{item.count}</p>
        <NavLink
          href={item.href}
          className="inline-flex items-center text-sm font-medium text-primary-blue hover:underline mt-2 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 rounded"
        >
          Explore
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </NavLink>
      </CardContent>
    </Card>
  );
}

function ExamCard({ exam }: { exam: typeof upcomingExams[0] }) {
  return (
    <Card variant="outlined" padding="md" className="h-full">
      <CardContent className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base font-semibold text-main-text line-clamp-2 flex-1">
            {exam.exam}
          </CardTitle>
          <span className="flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded-full bg-light-blue text-primary-blue">
            {exam.status}
          </span>
        </div>
        <p className="text-sm text-main-text/70 font-medium">{exam.organization}</p>
        <div className="flex items-center gap-2 text-sm text-main-text/60">
          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>{exam.date}</span>
        </div>
      </CardContent>
    </Card>
  );
}

function ResultCard({ result }: { result: typeof latestResults[0] }) {
  return (
    <Card variant="outlined" padding="md" className="h-full">
      <CardContent className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base font-semibold text-main-text line-clamp-2 flex-1">
            {result.title}
          </CardTitle>
          <span className="flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded-full bg-green-50 text-green-700">
            {result.status}
          </span>
        </div>
        <p className="text-sm text-main-text/70 font-medium">{result.organization}</p>
        <div className="flex items-center gap-2 text-sm text-main-text/60">
          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>{new Date(result.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
        </div>
      </CardContent>
    </Card>
  );
}

function GuideCard({ guide }: { guide: typeof careerGuides[0] }) {
  return (
    <Card variant="outlined" padding="md" className="h-full flex flex-col">
      <CardContent className="space-y-3 flex-1">
        <CardTitle className="text-base font-semibold text-main-text line-clamp-2">{guide.title}</CardTitle>
        <CardDescription className="text-main-text/70 line-clamp-3">{guide.description}</CardDescription>
        <div className="flex items-center justify-between pt-2 border-t border-light-grey">
          <span className="text-xs text-main-text/50">{guide.readTime}</span>
          <NavLink
            href={guide.href}
            className="text-sm font-medium text-primary-blue hover:underline focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 rounded"
          >
            Read Guide
            <svg className="w-4 h-4 ml-1 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </NavLink>
        </div>
      </CardContent>
    </Card>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Skip link is in layout */}

      {/* Hero Section */}
      <section className="bg-light-blue py-12 sm:py-16 lg:py-20" aria-labelledby="hero-heading">
        <Container size="2xl">
          <div className="max-w-3xl mx-auto text-center">
            <h1 id="hero-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-main-text mb-4">
              Find Your Next Career Opportunity
            </h1>
            <p className="text-lg sm:text-xl text-primary-blue font-medium mb-6">
              आपकी नौकरी, आपकी नई शुरुआत!
            </p>
            <p className="text-main-text/70 mb-8 max-w-2xl mx-auto">
              India&apos;s trusted job portal for government jobs, private jobs, work-from-home opportunities,
              admit cards, results, answer keys, syllabi, exam calendars, scholarships, and career guidance.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
              <label htmlFor="hero-search" className="sr-only">
                Search jobs by title, organization or keyword
              </label>
              <input
                id="hero-search"
                type="search"
                placeholder="Search jobs, organizations, keywords..."
                className="flex-1 px-4 py-3 text-base border border-light-grey rounded-md focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent bg-white"
                aria-describedby="search-hint"
              />
              <Button size="lg" className="whitespace-nowrap">
                Search Jobs
              </Button>
            </div>
            <p id="search-hint" className="mt-3 text-sm text-main-text/50">
              Try: "SSC CGL", "Software Engineer", "Work from home"
            </p>
          </div>
        </Container>
      </section>

      {/* Quick Categories */}
      <section className="py-12 sm:py-16 lg:py-20" aria-labelledby="categories-heading">
        <Container size="2xl">
          <div className="text-center mb-10">
            <h2 id="categories-heading" className="text-2xl sm:text-3xl font-bold text-main-text mb-3">
              Quick Categories
            </h2>
            <p className="text-main-text/70 max-w-2xl mx-auto">
              Browse the most popular job categories and resources
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {quickCategories.map((category) => (
              <NavLink
                key={category.href}
                href={category.href}
                className="group card flex flex-col items-center text-center p-4 sm:p-6 gap-3 transition-all duration-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2"
              >
                <div className="w-12 h-12 bg-light-blue rounded-full flex items-center justify-center text-primary-blue group-hover:bg-primary-blue group-hover:text-white transition-colors duration-200">
                  <CategoryIcon name={category.icon} />
                </div>
                <span className="text-sm font-medium text-main-text group-hover:text-primary-blue transition-colors duration-200">
                  {category.label}
                </span>
              </NavLink>
            ))}
          </div>
        </Container>
      </section>

      {/* Latest Government Jobs */}
      <section className="bg-light-grey py-12 sm:py-16 lg:py-20" aria-labelledby="govt-jobs-heading">
        <Container size="2xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h2 id="govt-jobs-heading" className="text-2xl sm:text-3xl font-bold text-main-text mb-2">
                Latest Government Jobs
              </h2>
              <p className="text-main-text/70">Recent government job notifications and vacancies</p>
            </div>
            <NavLink
              href="/jobs/latest"
              className="inline-flex items-center text-sm font-medium text-primary-blue hover:underline self-start sm:self-auto focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 rounded"
            >
              View All
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </NavLink>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {govtJobs.map((job) => (
              <JobCard key={job.title} job={job} />
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-main-text/60">
            <span className="font-medium text-primary-blue">Demo Listing — Not a real vacancy</span>
          </p>
        </Container>
      </section>

      {/* Latest Private Jobs */}
      <section className="py-12 sm:py-16 lg:py-20" aria-labelledby="private-jobs-heading">
        <Container size="2xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h2 id="private-jobs-heading" className="text-2xl sm:text-3xl font-bold text-main-text mb-2">
                Latest Private Jobs
              </h2>
              <p className="text-main-text/70">Recent private sector job opportunities</p>
            </div>
            <NavLink
              href="/jobs/private"
              className="inline-flex items-center text-sm font-medium text-primary-blue hover:underline self-start sm:self-auto focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 rounded"
            >
              View All
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </NavLink>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {privateJobs.map((job) => (
              <JobCard key={job.title} job={job} />
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-main-text/60">
            <span className="font-medium text-primary-blue">Demo Listing — Not a real vacancy</span>
          </p>
        </Container>
      </section>

      {/* Browse Jobs */}
      <section className="bg-light-grey py-12 sm:py-16 lg:py-20" aria-labelledby="browse-jobs-heading">
        <Container size="2xl">
          <div className="text-center mb-10">
            <h2 id="browse-jobs-heading" className="text-2xl sm:text-3xl font-bold text-main-text mb-3">
              Browse Jobs
            </h2>
            <p className="text-main-text/70 max-w-2xl mx-auto">
              Explore jobs by your preferred criteria
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {browseJobsCategories.map((item) => (
              <BrowseCategoryCard key={item.href} item={item} />
            ))}
          </div>
        </Container>
      </section>

      {/* Upcoming Exams */}
      <section className="py-12 sm:py-16 lg:py-20" aria-labelledby="upcoming-exams-heading">
        <Container size="2xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h2 id="upcoming-exams-heading" className="text-2xl sm:text-3xl font-bold text-main-text mb-2">
                Upcoming Exams
              </h2>
              <p className="text-main-text/70">Important exam dates and schedules</p>
            </div>
            <NavLink
              href="/exam-calendar"
              className="inline-flex items-center text-sm font-medium text-primary-blue hover:underline self-start sm:self-auto focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 rounded"
            >
              View Calendar
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </NavLink>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {upcomingExams.map((exam) => (
              <ExamCard key={exam.exam} exam={exam} />
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-main-text/60">
            <span className="font-medium text-primary-blue">Demo Listing — Not a real exam schedule</span>
          </p>
        </Container>
      </section>

      {/* Latest Results */}
      <section className="bg-light-grey py-12 sm:py-16 lg:py-20" aria-labelledby="latest-results-heading">
        <Container size="2xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h2 id="latest-results-heading" className="text-2xl sm:text-3xl font-bold text-main-text mb-2">
                Latest Results
              </h2>
              <p className="text-main-text/70">Recently declared exam results</p>
            </div>
            <NavLink
              href="/results"
              className="inline-flex items-center text-sm font-medium text-primary-blue hover:underline self-start sm:self-auto focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 rounded"
            >
              View All Results
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </NavLink>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {latestResults.map((result) => (
              <ResultCard key={result.title} result={result} />
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-main-text/60">
            <span className="font-medium text-primary-blue">Demo Listing — Not a real result</span>
          </p>
        </Container>
      </section>

      {/* Career Guides */}
      <section className="py-12 sm:py-16 lg:py-20" aria-labelledby="career-guides-heading">
        <Container size="2xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h2 id="career-guides-heading" className="text-2xl sm:text-3xl font-bold text-main-text mb-2">
                Career Guides
              </h2>
              <p className="text-main-text/70">Expert advice for your job search and career growth</p>
            </div>
            <NavLink
              href="/career-guides"
              className="inline-flex items-center text-sm font-medium text-primary-blue hover:underline self-start sm:self-auto focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 rounded"
            >
              View All Guides
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </NavLink>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {careerGuides.map((guide) => (
              <GuideCard key={guide.title} guide={guide} />
            ))}
          </div>
        </Container>
      </section>

      {/* Newsletter / Job Alerts */}
      <section className="bg-light-blue py-12 sm:py-16 lg:py-20" aria-labelledby="newsletter-heading">
        <Container size="2xl">
          <div className="max-w-2xl mx-auto text-center">
            <h2 id="newsletter-heading" className="text-2xl sm:text-3xl font-bold text-main-text mb-3">
              Stay Updated with Job Alerts
            </h2>
            <p className="text-main-text/70 mb-8">
              Get the latest government jobs, private jobs, admit cards, and results delivered to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" aria-label="Job alerts signup">
              <label htmlFor="email-input" className="sr-only">
                Email address
              </label>
              <input
                id="email-input"
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 text-base border border-light-grey rounded-md focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent bg-white"
                disabled
                aria-describedby="newsletter-note"
              />
              <Button type="button" size="lg" variant="primary" disabled className="whitespace-nowrap">
                Subscribe
              </Button>
            </form>
            <p id="newsletter-note" className="mt-4 text-sm text-main-text/60">
              <span className="font-medium text-primary-blue">Coming Soon</span> — This feature will be enabled after backend integration.
            </p>
          </div>
        </Container>
      </section>
    </main>
  );
}