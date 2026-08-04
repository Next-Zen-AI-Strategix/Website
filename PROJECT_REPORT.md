# Project Report - Next Zen AI Strategix Website

Date: 2026-05-24

## 1. Executive Summary
The project is a Next.js (App Router) marketing and careers site for Next Zen AI Strategix, an AI-centric IT consulting and innovation company operating across the USA and India. It serves three primary goals:
- Present the company brand, services, and differentiators on a high-impact landing page.
- Generate inbound leads through a contact form with reCAPTCHA and email notifications.
- Power a careers system with job listings, applications, and a lightweight admin portal backed by Supabase.

## 2. Business Context and Goals
Primary audiences:
- Enterprise decision makers seeking AI, cloud, cybersecurity, and digital transformation services.
- Job candidates in the USA and India applying for open roles.
- Internal admin users managing job postings and articles.

Core outcomes:
- Brand credibility and service discovery.
- Qualified contact submissions sent to the business inbox.
- Structured job applications stored in Supabase and visible in admin UI.

## 3. Tech Stack and Dependencies
Frontend and framework:
- Next.js 16 App Router, React 19, TypeScript.
- Tailwind CSS v4 with custom global styles and animation utilities.
- Font Awesome icon system for UI consistency.
- Google Fonts: Plus Jakarta Sans and JetBrains Mono.

Backend and services:
- Supabase (Postgres + Auth + Storage) for jobs, applications, articles, contact submissions, and resume uploads.
- Google OAuth via Supabase Auth for candidate sign-in and admin apps (secondary admin page).
- Google reCAPTCHA (client v2 checkbox, server verification via siteverify).
- Brevo SMTP via Nodemailer for contact form email alerts.

Other libraries:
- Lenis for smooth scrolling.
- react-google-recaptcha for the checkbox widget.
- dotenv for local script execution.

## 4. Project Structure Overview
Top-level folders:
- src/app: App Router routes and API endpoints.
- src/components: Reusable UI sections and utilities.
- src/lib: Supabase client, data access helpers, reCAPTCHA verification.
- src/data: Static content (articles used for homepage and sitemap).
- public: Media assets (logos, hero video, icons).
- supabase/migrations: Database schema and policy migrations.
- scripts: Operational scripts for migrations, policies, and email testing.
- old code: Legacy project snapshot (not active).

## 5. Global Layout, SEO, and Performance
Layout and providers:
- Root layout includes structured data (JSON-LD) for Organization, WebSite, and ProfessionalService.
- Fonts are loaded via next/font for optimization.
- Providers: LoadingProvider (initial spinner), RecaptchaProvider (passthrough), LenisProvider (smooth scrolling and anchor navigation).

SEO and metadata:
- Comprehensive metadata: title template, description, keywords, Open Graph, and Twitter cards.
- Canonical URL and robots metadata configured.
- sitemap.xml is generated and includes static routes plus entries derived from static articles.

Security headers:
- Next.js headers include CSP, HSTS, X-Frame-Options, and other standard headers.
- CSP allows Supabase, Google reCAPTCHA domains, Brevo SMTP relay, and Vercel live preview.

## 6. Architecture and Data Flow Diagrams

Architecture (high level):

```mermaid
flowchart LR
  subgraph Users
    Visitor[Website Visitor]
    Candidate[Job Candidate]
    Admin[Admin User]
  end

  subgraph Vercel[Next.js App on Vercel]
    UI[App Router Pages]
    API[/API Routes/]
  end

  subgraph Supabase
    Auth[Auth]
    DB[(Postgres DB)]
    Storage[(Storage - Resumes)]
  end

  Brevo[Brevo SMTP]
  Recaptcha[Google reCAPTCHA]
  GoogleOAuth[Google OAuth]
  DNS[Domain + DNS]

  Visitor --> UI
  Candidate --> UI
  Admin --> UI
  DNS --> UI
  UI --> API
  UI --> DB
  UI --> Storage
  API --> DB
  API --> Recaptcha
  API --> Brevo
  Auth --> GoogleOAuth
  UI --> Auth
```

Data flow (key journeys):

```mermaid
flowchart TB
  subgraph Contact_Flow[Contact Form]
    C1[Visitor submits form] --> C2[Next.js client]
    C2 --> C3[Supabase: contact_submissions]
    C2 --> C4[/api/contact]
    C4 --> C5[reCAPTCHA siteverify]
    C4 --> C6[Brevo SMTP email]
  end

  subgraph Careers_Flow[Job Application]
    J1[Candidate signs in] --> J2[Supabase Auth - Google OAuth]
    J2 --> J3[Return to apply form]
    J3 --> J4[Resume upload]
    J4 --> J5[Supabase Storage]
    J3 --> J6[Supabase: job_applications]
    J3 --> J7[/api/apply]
    J7 --> J8[reCAPTCHA siteverify]
  end

  subgraph Admin_Flow[Admin Portal]
    A1[Admin login] --> A2[/api/admin/auth]
    A2 --> A3[Session flag in browser]
    A3 --> A4[Supabase: jobs, applications, articles]
  end

  subgraph Insights_Flow[Insights]
    I1[Reader opens /insights] --> I2[Supabase: articles]
  end
```

## 7. Route Inventory and Behavior

### Marketing and Content Routes
- / (Home)
  - Sections: Background, Header, Hero (video), Marquee, WhatWeDo, WhoWeAre, IndustriesWeServe, WhyChooseUs, HowWeTransform, WhatWeThink, Contact, Footer.
  - Uses static articles for the "What We Think" preview.

- /services
  - Lists all services with icons and features.
  - Mobile carousel and desktop grid; CTA to contact section.

- /services/[slug]
  - Service detail pages driven by an in-file dataset (title, image, overview, offerings, benefits).
  - Invalid slugs return 404 via notFound().

- /services/quant-finance-research
  - Specialized, standalone page for quant finance research services.

- /insights
  - Fetches articles from Supabase (published only).
  - Category filters, featured articles, newsletter CTA (front-end only).

- /insights/[slug]
  - Fetches a single article from Supabase by slug.
  - Renders content via Markdown-like formatting transforms.
  - Shows related articles by category.

### Careers and Application Routes
- /careers
  - Job listings from Supabase filtered by USA/India.
  - Benefits, office info, open roles list, and email CTA for speculative applications.

- /careers/job/[jobId]
  - Job detail view (description, responsibilities, requirements).
  - Apply CTA links to application flow.

- /careers/apply/[jobId]
  - Multi-step application form with Google OAuth sign-in.
  - Steps:
    1) Personal and professional details, resume upload, online presence.
    2) Immigration (USA only).
    3) EEO self-identification.
    4) Review and submit with reCAPTCHA.
  - Resume stored in Supabase Storage (signed URL for 1 year).
  - Supabase insert happens client-side; /api/apply validates reCAPTCHA server-side.

- /careers/apply/callback and /auth/callback
  - Supabase Auth callback handlers; redirect to stored return URL or /careers.

- /careers/login
  - Placeholder page indicating user auth is coming soon.

- /careers/dashboard
  - Placeholder for applicant dashboard (not yet implemented).

### Admin and Management Routes
- /admin
  - Full admin portal with username/password login.
  - Tabs: Applications, Jobs, Articles.
  - Applications tab: filters, status updates, resume and profile links, realtime refresh.
  - Jobs tab: create/edit/delete jobs, toggle active status, manage requirements/responsibilities.
  - Articles tab: create/edit/delete, publish/unpublish, feature toggle, Markdown content.

- /careers/admin/dashboard
  - Placeholder admin dashboard (coming soon).

- /careers/admin/applications
  - Separate admin applications view using Supabase Google OAuth.
  - Filters by country and status; detail panel with status update.

### Legal and System Routes
- /privacy-policy
  - Privacy policy content.

- /terms
  - Terms of service with SMS program disclosures.

- /robots.txt
  - Disallows admin, dashboard, and API routes; references sitemap.

- /sitemap.xml
  - Static pages plus entries derived from src/data/articles.

### API Routes
- /api/contact
  - Validates reCAPTCHA, sends notification email via Brevo SMTP, logs submission.

- /api/apply
  - Validates reCAPTCHA for job application form (client handles DB insert).

- /api/admin/auth
  - Validates admin username/password from environment variables.

## 8. Component Inventory

Core layout and utility components:
- Header: Fixed navigation with anchor links and mobile menu.
- Footer: Company links, offices, legal links, and social icons.
- Background: Fixed background layers with grain overlay.
- FadeInUp: IntersectionObserver-based animation wrapper.
- Spinner: Full-screen loading spinner.
- Carousel: Swipeable slider with dots and arrows.
- ExpandableCard: Accordion-style mobile cards.
- LenisProvider: Smooth scrolling and anchor handling.
- LoadingProvider: Initial loading state (800ms).
- RecaptchaProvider: Passthrough wrapper (kept for compatibility).

Homepage sections:
- Hero: Video background with primary CTAs.
- Marquee: Animated brand promise strip.
- WhatWeDo: Service overview with carousel/grid.
- WhoWeAre: Mission, vision, and values.
- IndustriesWeServe: Industry focus with carousel/grid.
- WhyChooseUs: Reasons and differentiators.
- HowWeTransform: Four-step methodology.
- WhatWeThink: Latest 3 static insights.
- Contact: Lead form with reCAPTCHA and SMS opt-in.

Additional marketing sections (available but not on homepage):
- Capabilities, Industries (legacy), Stats, HowItWorks, Testimonials, TrustedBy, FAQ, CTABanner.

## 9. Data Model (Supabase)

Primary tables (from types and migrations):
- jobs
  - id, title, department, location, location_country, type, description, full_description, requirements, responsibilities, salary_range, is_active, created_at, updated_at.

- job_applications
  - core: id, job_id, user_id, full_name, email, phone, resume_url, cover_letter, years_experience, status.
  - extended: linkedin_url, portfolio_url, current_location, current_company, current_title, expected_salary, notice_period, preferred_start_date, github_url, how_did_you_hear.
  - immigration (USA): is_authorized_usa, requires_sponsorship, visa_status, visa_status_other, requires_cpt, is_stem_degree, opt_expiration_date, has_h1b_history, has_j1_history, is_subject_to_212e, has_i140_filed, requires_future_sponsorship, immigration_certified.
  - EEO: gender, gender_self_describe, race_ethnicity, has_disability, is_veteran, eeo_acknowledged.

- contact_submissions
  - id, name, email, phone, interest, details, sms_opt_in, status, created_at.

- articles
  - id, slug, title, excerpt, content, category, published_date, read_time, icon, featured, is_published, created_at, updated_at.

- user_profiles
  - id, email, full_name, avatar_url, phone, linkedin_url, portfolio_url, resume_url, created_at, updated_at.

Storage:
- resumes bucket with signed URLs for candidate resumes.

## 10. Supabase Integration Details
- src/lib/supabase.ts provides:
  - Client-side Supabase access (anon key).
  - Service-role client factory for server-side tasks.
  - Helpers for jobs, applications, articles, and contact submissions.
  - Auth helpers (Google OAuth sign-in, sign-out).
  - Resume upload helper with signed URL creation.

Database setup is defined in supabase/migrations, including jobs, applications, articles, storage policies, and contact submissions updates.

## 11. Contact Form and Email Pipeline
- Contact form:
  - Collects name, email, optional phone, interest, message, SMS opt-in.
  - Submits to Supabase contact_submissions.
  - Sends email via /api/contact (Nodemailer + Brevo SMTP).
  - reCAPTCHA validation is enforced server-side.

- Email templates:
  - HTML email with branding, timestamp, and optional phone/SMS sections.
  - Test harness exists in scripts/test-email.js.

## 12. Careers Application Pipeline
- Candidate flow:
  - Google OAuth sign-in via Supabase Auth.
  - Application form is multi-step and includes validation.
  - Resume upload to Supabase Storage.
  - Application insert to job_applications.
  - /api/apply verifies reCAPTCHA server-side.

- Admin processing:
  - /admin portal supports status updates and resume links.
  - /careers/admin/applications provides an alternative Google-auth view.

## 13. Deployment and Hosting
- Hosting: Vercel (Next.js-native hosting).
- Domain: nextzenaistrategix.com (canonical URL in metadata).
- Build commands: npm run build, npm run start.
- Ensure production environment variables are set in Vercel.

## 14. Environment Variables (Placeholders)

Public (exposed to client):
- NEXT_PUBLIC_SUPABASE_URL=
- NEXT_PUBLIC_SUPABASE_ANON_KEY=
- NEXT_PUBLIC_RECAPTCHA_SITE_KEY=

Server-only:
- SUPABASE_SERVICE_ROLE_KEY=
- RECAPTCHA_SECRET_KEY=
- BREVO_SMTP_LOGIN=
- BREVO_SMTP_KEY=
- ADMIN_USERNAME=
- ADMIN_PASSWORD=

Optional:
- NEXT_PUBLIC_SITE_URL=

## 15. Accounts and Passwords (Fill In)

Vercel:
- Account email:
- Team name:
- Project name:
- Region:
- 2FA enabled (yes/no):

Supabase:
- Organization:
- Project name:
- Project ref:
- Admin email:
- Billing owner:

Google Cloud / OAuth:
- Project ID:
- OAuth client ID:
- OAuth client secret:
- Consent screen support email:

reCAPTCHA:
- Site key:
- Secret key:

Brevo SMTP:
- SMTP login email:
- SMTP key:
- Sender domain:

Domain / DNS:
- Registrar:
- DNS provider:
- Primary domain:
- SSL / certificates:

## 16. Scripts and Maintenance Tasks

Scripts:
- scripts/apply-phone-migration.js
  - Applies contact_submissions phone/SMS columns.
- scripts/apply-rls-policies.js
  - Verifies RLS behavior (uses Supabase anon/service keys).
- scripts/reset-rls-policies.js
  - Resets policies for jobs and applications.
- scripts/test-email.js
  - Sends a Brevo SMTP test email.
- scripts/update-jobs-to-internship.js
  - Updates jobs type to Internship for USA and India.

Supabase migrations (chronological):
- 001_initial_schema.sql
- 002_full_careers_system.sql
- 003_storage_bucket.sql
- 004_storage_policies.sql
- 005_add_application_fields.sql
- 006_admin_rls_policies.sql
- 007_reset_rls_policies.sql
- 008_fix_rls_policies.sql
- 009_add_job_full_description.sql
- 010_add_full_description.sql
- 011_fix_jobs_rls.sql
- 012_articles_table.sql
- 013_add_sample_articles.sql
- 014_update_usa_jobs_to_internship.sql
- 015_update_india_jobs_to_internship.sql
- 016_update_all_jobs_to_internship.sql
- 017_fix_contact_submissions_rls.sql
- 018_add_phone_sms_to_contact.sql

## 17. Risks and Recommendations
- Hard-coded Supabase keys exist in scripts (apply-rls-policies.js, reset-rls-policies.js). Move to environment variables to avoid leakage.
- /api/apply only verifies reCAPTCHA; DB insert is client-side. Consider server-side inserts with service role for better integrity control.
- Admin portal relies on a username/password stored in environment variables and a sessionStorage flag. Consider stricter auth and server-side sessions.
- Sitemap uses static articles rather than Supabase articles; consider syncing or generating from DB to avoid mismatches.
- Separate admin experiences (/admin vs /careers/admin/applications). Decide on a single, consistent admin path.

## 18. Public Assets
Key public files:
- hero.mp4 (home hero background video)
- logo.png, footer_logo.png
- only logo.png, only logo white.png
- SVG assets: globe.svg, file.svg, next.svg, vercel.svg, window.svg

## 19. Legacy Folder
The old code folder contains a previous version of the project and is not referenced by the current build. If not needed, archive or remove to avoid confusion.
