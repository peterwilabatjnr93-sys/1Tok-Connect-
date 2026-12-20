# 1Tok Connect

1Tok Connect is a Next.js 15 + Supabase community platform for Papua New Guinea and the world.

## Current app foundation
- Email/password account registration and login through Supabase Auth
- Member profiles and public profile discovery
- Public text posts, likes and comments
- Business directory pages
- Private dating profile editor with an 18+ age check
- Private conversation creation and text messaging
- Live-session listings

## Supabase
The application uses the configured Supabase project through `lib/supabase.ts`. Only a Supabase publishable key or legacy anon key belongs in browser code. Never add a service-role or secret key to this repository.

The public schema already has row-level security enabled and policies for profiles, posts, likes, comments, business pages, dating profiles, conversations, messages and live listings.

## Deploy to Vercel
1. Import the GitHub repository `peterwilabatjnr93-sys/1Tok-Connect-` into Vercel, or confirm the existing Vercel project is linked to this repository.
2. Keep the framework preset as Next.js and use the default build command `npm run build`.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in Vercel Project Settings → Environment Variables. The example file uses a placeholder only.
4. In Supabase Authentication URL Configuration, set the production Site URL and add the Vercel deployment URL to Redirect URLs.
5. Deploy and test registration, email confirmation, sign-in, profile updates, feed posting, comments, likes, business pages and messaging.

## Not yet production-complete
- Image/video uploads require a configured Supabase Storage bucket and carefully scoped storage policies.
- Actual live video requires a streaming provider and server-side token generation.
- Dating discovery/matching is intentionally not public; the current RLS rules keep dating profiles private.
- Payments, subscriptions, creator payouts, ad monetisation, moderation operations, privacy policy, terms and legal review still need setup.
- Test on mobile devices and run a production security review before public promotion.

This repository is a working foundation, not a claim that all production services or monetisation are already live.
