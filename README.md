# SAHHA NET — Market Validation Website

A bilingual Arabic/French React + TypeScript + Vite website for introducing the SAHHA NET HealthTech concept and collecting separate anonymous doctor/patient research responses.

## Scope and important limitation

This repository is the **market-validation website**, not the live medical booking platform. It does not provide active appointments, remote queues, medical records, diagnosis, or clinical services. Do not store medical records or health documents in this database.

## Local setup

1. Install Node.js 20.19+ or 22.12+.
2. Copy `.env.example` to `.env.local`.
3. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` for the browser client.
4. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` for serverless API routes. The service-role key is secret and must never use a `VITE_` prefix.
5. In Supabase SQL Editor, run `database/schema.sql`.
6. Create a Supabase Auth user for the administrator. Then run the commented admin-role insert in the SQL file after replacing `YOUR_ADMIN_EMAIL`.
7. Enable Google as an OAuth provider in Supabase only if you want Google sign-in. Add the production and preview callback URLs shown by Supabase to the Google Cloud OAuth client, and set the redirect URL allow-list in Supabase.
8. Run `npm install`, `npm run dev`.

## Environment variables

- `VITE_SUPABASE_URL`: Supabase project URL (public browser config).
- `VITE_SUPABASE_ANON_KEY`: Supabase anon/publishable key (public browser config).
- `SUPABASE_URL`: Supabase project URL for server routes.
- `SUPABASE_SERVICE_ROLE_KEY`: server-only service-role key.
- `APP_ORIGIN`: optional exact production origin, e.g. `https://your-domain.dz`. If omitted, API requests with an `Origin` header must match the request host.

The public website can render without Supabase configuration, but survey submissions and admin authentication will not work until the environment and schema are configured.

## Database and privacy

- `doctor_responses` and `patient_responses` store questionnaire fields only and do not collect contact details.
- `pilot_registrations` and `contact_inquiries` store identifiable contact details separately.
- Researcher accounts may view anonymous questionnaire responses only. Admin accounts may also view pilot registrations and contact inquiries.
- RLS is enabled and direct anon/authenticated table privileges are revoked. Server API routes use the service-role key.
- This is not a medical records database. Do not use it for patient health records or clinical information.
- Review applicable Algerian privacy, health-sector and data-hosting obligations before public collection or before handling any sensitive data.

## Deployment to Vercel

1. Import the repository into Vercel.
2. Add the five environment variables above as required (APP_ORIGIN optional).
3. Deploy with the Vite defaults (`npm run build`).
4. Confirm `/api/stats` returns a valid response after the SQL schema is installed.
5. Submit test responses in Arabic and French; confirm they appear in Supabase.
6. Test `/login` with an authorized user, then confirm a non-admin user is denied by `/api/admin-data`.
7. Before a larger public campaign, add a distributed rate limiter or WAF. The included in-memory limiter is a basic first layer, not a globally shared limit across serverless instances.

## Commands

- `npm run dev` — local development.
- `npm run build` — TypeScript checks and production Vite build.
- `npm run lint` — ESLint checks.
- `npm run preview` — preview the production build locally.
