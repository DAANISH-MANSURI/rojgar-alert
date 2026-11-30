'use client';

import { Logo } from './Logo';
import { NavLink } from './NavLink';

const footerNav = {
  jobs: [
    { label: 'Latest Government Jobs', href: '/jobs/latest' },
    { label: 'Private Jobs', href: '/jobs/private' },
    { label: 'Work From Home Jobs', href: '/jobs/wfh' },
    { label: 'Admit Cards', href: '/admit-cards' },
    { label: 'Results', href: '/results' },
    { label: 'Answer Keys', href: '/answer-keys' },
  ],
  resources: [
    { label: 'Syllabus', href: '/syllabus' },
    { label: 'Exam Calendar', href: '/exam-calendar' },
    { label: 'Scholarships', href: '/scholarships' },
    { label: 'Career Guides', href: '/career-guides' },
  ],
  browse: [
    { label: 'State-wise Jobs', href: '/jobs/state-wise' },
    { label: 'Qualification-wise Jobs', href: '/jobs/qualification-wise' },
    { label: 'Department-wise Jobs', href: '/jobs/department-wise' },
  ],
  legal: [
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Disclaimer', href: '/disclaimer' },
    { label: 'Terms of Service', href: '/terms' },
  ],
};

const socialLinks = [
  { label: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
  { label: 'Facebook', href: 'https://facebook.com', icon: 'facebook' },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
  { label: 'YouTube', href: 'https://youtube.com', icon: 'youtube' },
];

function SocialIcon({ name }: { name: string }) {
  const icons: Record<string, React.ReactNode> = {
    twitter: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
      </svg>
    ),
    facebook: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
      </svg>
    ),
    linkedin: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
      </svg>
    ),
    youtube: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M23.498 6.186a3.178 3.178 0 00-2.122-2.136C19.505 3.54 12 3.54 12 3.54s-7.505 0-9.377.51a3.178 3.178 0 00-2.122 2.136C.83 7.592.51 11.253.51 12s.32 4.408.872 5.814a3.178 3.178 0 002.122 2.136c1.871.51 9.376.51 9.376.51s7.505 0 9.377-.51a3.178 3.178 0 002.122-2.136c.552-1.407.872-5.068.872-5.068s-.319-4.408-.872-5.814zm-9.87 2.842l-4.813 3.035a.5.5 0 000 .83l4.813 3.034a.5.5 0 00.83-.415V9.443a.5.5 0 00-.83-.415z" clipRule="evenodd" />
      </svg>
    ),
  };

  return icons[name] || null;
}

export function Footer() {
  return (
    <footer className="bg-light-grey border-t border-light-grey">
      <div className="container-main py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 lg:col-span-1">
            <Logo size="lg" showTagline={true} aria-hidden="true" />
            <p className="mt-4 text-sm text-main-text/70">
              India&apos;s trusted job portal for government jobs, private jobs, and career guidance.
            </p>
            <div className="mt-6 flex gap-4" aria-label="Social media links">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-main-text/50 hover:text-primary-blue transition-colors focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 rounded"
                  aria-label={social.label}
                >
                  <SocialIcon name={social.icon} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-labelledby="jobs-heading">
            <h2 id="jobs-heading" className="font-semibold text-main-text mb-4">Jobs</h2>
            <ul className="space-y-3" role="list">
              {footerNav.jobs.map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href} className="text-sm text-main-text/70 hover:text-primary-blue">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="resources-heading">
            <h2 id="resources-heading" className="font-semibold text-main-text mb-4">Resources</h2>
            <ul className="space-y-3" role="list">
              {footerNav.resources.map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href} className="text-sm text-main-text/70 hover:text-primary-blue">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="browse-heading">
            <h2 id="browse-heading" className="font-semibold text-main-text mb-4">Browse Jobs</h2>
            <ul className="space-y-3" role="list">
              {footerNav.browse.map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href} className="text-sm text-main-text/70 hover:text-primary-blue">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="legal-heading">
            <h2 id="legal-heading" className="font-semibold text-main-text mb-4">Legal</h2>
            <ul className="space-y-3" role="list">
              {footerNav.legal.map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href} className="text-sm text-main-text/70 hover:text-primary-blue">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="pt-8 border-t border-light-grey">
          <p className="text-sm text-main-text/60 text-center">
            &copy; {new Date().getFullYear()} Rojgar Alert. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}