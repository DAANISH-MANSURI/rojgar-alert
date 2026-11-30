# Rojgar Alert — Claude Code Project Instructions

## 1. Project Identity

- **Project name:** Rojgar Alert
- **Tagline:** Your Job, Your New Beginning!
- **Audience:** Indian job seekers.
- **Primary purpose:** Build a reliable, mobile-friendly job portal for government jobs, private jobs, work-from-home opportunities, admit cards, results, answer keys, syllabi, exam calendars, scholarships, and career guidance.

## 2. Source of Truth

- Treat `Rojgar_Alert_Project_Master_Plan.docx` as the full project specification and phased roadmap.
- Follow this file together with these instructions.
- If any requirement is unclear or conflicts with an existing implementation, explain the issue and ask for approval. Do not silently remove or simplify planned features.
- Work on one approved phase at a time. Do not build the entire project in one step.

## 3. Official Visual Theme and Design System

The official Rojgar Alert theme is **Facebook-inspired light blue and white**. Facebook is a color reference only; do not copy its logo, branding, or interface layout.

Use this exact palette consistently across the public website and admin dashboard:

| Design token | Hex value | Intended use |
|---|---|---|
| Light Blue | `#E7F3FF` | Soft highlighted sections, selected states, subtle backgrounds |
| White | `#FFFFFF` | Main page backgrounds, cards, content surfaces |
| Primary Blue | `#1877F2` | Primary buttons, links, active navigation, important icons |
| Light Grey | `#F0F2F5` | Secondary backgrounds and neutral page areas |
| Main Text | `#1C1E21` | Primary readable text and headings |

Design requirements:
1. Use a clean, modern, professional, uncluttered light interface.
2. Use white as the primary background and soft light blue for highlighted sections.
3. Use the primary blue for buttons, links, icons, and active navigation states.
4. Use light grey for secondary backgrounds and supporting surfaces.
5. Use white job cards with subtle borders and restrained shadows.
6. Maintain strong text contrast, readable typography, and accessible focus/hover states.
7. Make every page responsive across desktop, tablet, and mobile.
8. Apply the same design tokens consistently to the homepage, listings, job details, static pages, and admin dashboard.
9. Do not introduce a dark or unrelated color theme unless the user explicitly approves it.

## 4. Preferred Technology Stack

- Next.js App Router
- React and TypeScript
- Tailwind CSS
- Supabase PostgreSQL, Auth, and Storage
- Vercel hosting
- Git version control

Before changing the existing stack, inspect the workspace and explain why a change is needed. Obtain approval first.

## 5. Public Website Modules

Plan and implement the modules described in the master plan, including:

- Home
- Latest Government Jobs
- Private Jobs
- Work From Home Jobs
- Admit Cards
- Results
- Answer Keys
- Syllabus
- Exam Calendar
- Scholarships
- Career Guides
- State-wise, qualification-wise, and department/organization-wise job browsing
- About, Contact, Privacy Policy, Disclaimer, and Terms

Use clear navigation, search, filters, pagination, breadcrumbs, and related-content links where appropriate.

## 6. Job Content and Data Integrity

A job record may include:

- Job title and organization
- Number of vacancies
- Qualification and eligibility
- Age limit and relaxation
- Application fee
- Salary/pay scale
- Important dates
- Selection process
- How to apply
- Official notification PDF/link
- Official application link
- FAQs and related jobs
- SEO metadata
- Publication status and expiry information

**Never invent or guess** vacancies, dates, eligibility, age limits, fees, salaries, selection steps, or official links. Use official notifications or verified official sources. Clearly label any development-only sample content as sample data. Do not present sample records as real vacancies.

## 7. Search, Filters, and Browsing

Support relevant filters such as keyword, qualification, state, department/organization, job type, salary, experience, and status, plus sorting and pagination where appropriate. Keep filters usable on mobile.

## 8. Admin Dashboard

Build a secure admin area with:

- Secure admin login; no public admin sign-up
- Dashboard overview
- Add, edit, preview, publish, unpublish, and delete job posts
- Drafts and scheduled publishing where planned
- Job expiry management
- Categories, states, and organizations management
- Static page/content management
- SEO fields
- Centralized Ad Manager
- Analytics and subscriber management
- Admin/editor roles and permissions where required

Protect admin routes and actions. Do not expose secrets or privileged operations to the client.

## 9. Database and Backend

The planned data model may include:

- `jobs`
- `categories`
- `organizations`
- `states`
- `profiles` / users
- `pages`
- `ads`
- `subscribers`
- `job_views`
- `site_settings`

Inspect the master plan and existing schema before creating or changing tables. Use Supabase Row Level Security (RLS), server-side validation, and least-privilege access. Do not commit secrets; use environment variables.

## 10. SEO, Accessibility, and Performance

Implement the planned SEO and quality requirements, including:

- Page metadata and clean URLs
- Canonical URLs
- Sitemap and robots rules
- Breadcrumbs and useful internal links
- Appropriate structured data only when the page content qualifies
- Social sharing metadata
- Admin pages excluded from indexing
- Responsive layouts and accessible controls
- Optimized images, fonts, and loading behavior
- Google Search Console setup after deployment, when applicable

Do not add misleading structured data or claim that SEO guarantees rankings.

## 11. Advertising and Monetization

Use a centralized Ad Manager designed to support approved ad providers such as AdSense, Adsterra, and Monetag, subject to each provider's current policies.

Planned placements may include header, between listing cards, sidebar, job details, related jobs, and footer. Provide controls to enable/disable placements and configure desktop/mobile behavior. Prevent duplicate script loading.

Ads must not imitate or obscure navigation, job details, or apply controls. Never encourage invalid clicks, self-clicking, accidental clicks, or policy violations. Do not promise ad approval or earnings. Respect provider-specific restrictions; for example, do not add popunders to an AdSense setup.

## 12. Security and Reliability

- Validate all user input on the server.
- Apply authentication, authorization, and role checks.
- Configure Supabase RLS policies carefully.
- Protect uploads and validate file types and sizes.
- Add rate limiting where appropriate.
- Keep credentials and API keys in environment variables.
- Add suitable error handling, logging, and backup practices.
- Avoid destructive changes without explicit approval.

## 13. Phased Development Roadmap

Follow the phase order in the master plan. The overall sequence is:

0. Workspace audit and project setup
1. Brand system and responsive layout
2. Homepage UI
3. Public listing and category pages
4. Job detail page
5. Supabase database and data access
6. Admin authentication and roles
7. Admin job management
8. Admin content, categories, and pages
9. SEO
10. Ad Manager
11. Analytics and subscribers
12. Testing, security, and performance
13. Deployment and launch
14. Future enhancements

Do not begin a phase until the user approves its implementation plan. Do not jump ahead or combine phases without permission.

## 14. Mandatory Claude Code Workflow

For every phase:

1. Read these instructions and consult the relevant sections of `Rojgar_Alert_Project_Master_Plan.docx`.
2. Inspect the existing code and identify dependencies before proposing changes.
3. Explain the phase goal, files likely to change, implementation steps, risks, and tests.
4. Wait for explicit user approval before editing files, installing packages, running migrations, or making other project changes.
5. Make only the approved changes for the current phase.
6. Preserve existing working code and unrelated files.
7. Run appropriate checks and tests after implementation.
8. Report changed files, completed work, test commands/results, known limitations, and the recommended next step.
9. If a requirement is ambiguous or a destructive action is needed, stop and ask.

## 15. Workspace Safety

- At the beginning of work, inspect the workspace structure, Git status, package files, scripts, and current app configuration.
- Never delete, overwrite, rename, or restructure existing files without explaining the reason and receiving approval.
- Do not assume the workspace is empty.
- Do not run broad cleanup commands.
- Do not install dependencies or initialize a new project until the user approves the setup plan.
- Keep changes small, reviewable, and phase-specific.

## 16. Current Project Status

- Current phase: **Part 0 — Workspace Audit & Project Setup**
- The Facebook-inspired light blue and white theme is an approved design requirement.
- Do not assume any phase has been implemented unless the user or workspace confirms it.
- The immediate task is to inspect the workspace and report findings and a setup plan. Do not modify files until the user approves.
