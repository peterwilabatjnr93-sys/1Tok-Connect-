# 1Tok Connect

**One World. One Connection.**

1Tok Connect is a global community platform for sharing stories, discovering cultures, meeting people and supporting businesses.

## Current app foundation
- Next.js 15 + React 19
- Supabase email/password authentication
- Public community feed with post creation and likes
- Search across feed text, authors and countries
- Responsive mobile and desktop layout
- Supabase Row Level Security on public data tables
- Private dating profile, conversations, messages, LIVE-session and business-page tables prepared in the separate 1Tok Connect database

## Local setup
1. Use Node.js 22 or newer.
2. Copy .env.example to .env.local.
3. Add the 1Tok Connect Supabase URL and publishable key (legacy anon key is supported by the current variable name).
4. Run npm install, then npm run dev.

## Environment
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY (use the project's publishable key value here; never use a service-role or secret key in a browser app)

## Not yet production-ready
Photo/video uploads, realtime private messaging UI, LIVE video provider integration, dating discovery and age/identity verification, moderation operations, payment/creator monetization, legal/privacy pages, and full end-to-end security testing still need implementation. Dating access must remain adult-only and separate from public profiles.

## Deployment
Connect this repository to Vercel, set the two public Supabase environment variables, deploy a preview, and test authentication and posting before promoting to production. A successful deployment is not the same as a completed global social platform.
