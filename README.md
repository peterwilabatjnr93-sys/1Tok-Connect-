# 1Tok Connect
A Next.js 15 starter for the 1Tok Connect global community platform.

## Local setup
1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env.local`.
3. In the separate Supabase project **1Tok Connect**, copy its publishable key (or legacy anon key) into `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Never put a service-role key in a browser app.
4. Run `npm install`, then `npm run dev`.

## Current status
The repository contains the responsive landing page and basic email/password Supabase authentication wiring. The database foundation is separate. This is not yet a complete social platform or deployed website. Feed posting, messaging UI, media storage, LIVE streaming, dating workflows, moderation, payments and production security review remain to be built.

## Deployment
Deploy this repository with a Next.js host such as Vercel and configure the two public Supabase environment variables in the hosting project.
