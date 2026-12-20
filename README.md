# Toks.Live

Toks.Live is a Next.js 15 + Supabase social entertainment platform for Papua New Guinea and a worldwide audience.

## Implemented in the app

- Email/password registration, login, confirmation and password-reset flows
- Member profiles and profile-picture uploads
- Social feed with image/video posts, likes, comments, reposts and sharing
- Discover search for members and creators
- Music and entertainment discovery sections
- Private conversations and text messaging
- LIVE room listings, host camera/microphone capture, WebRTC host-to-viewer streaming, room chat and shareable invitations
- Virtual LIVE gift catalogue, coin-wallet ledger, gift transactions, realtime gift events and animated in-room gift effects
- Private founder credit in the account/profile area

## Supabase configuration

The app uses the Supabase project configured in `lib/supabase.ts`. Browser code must use only the publishable key (or legacy anon key); never commit a service-role key or other secret.

The current Supabase project has the `avatars` and `post-media` Storage buckets configured, with authenticated users restricted to their own upload folders. The `supabase_realtime` publication includes live chat, live participants, WebRTC signalling and gift transactions.

For a new environment, apply the database migrations/schema and recreate these buckets and RLS policies before testing uploads. Check the Storage bucket limits and allowed MIME types against the app's upload validation.

## Deploy to Vercel

1. Import `peterwilabatjnr93-sys/1Tok-Connect-` into Vercel and select the Next.js framework preset.
2. Use `npm run build` as the build command.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in Vercel Project Settings → Environment Variables. Use `.env.example` as the template; never use a service-role key in a browser variable.
4. In Supabase Authentication → URL Configuration, set the production Site URL and add the exact Vercel production and preview callback URLs that you intend to use.
5. Deploy, then test account confirmation, login/logout, password reset, uploads, feed playback, messaging and LIVE from two separate devices.

## Important launch limitations

- LIVE video currently uses browser WebRTC with public STUN servers. It is host-to-viewer streaming, not a multi-host stage. Some mobile carriers, corporate networks and restrictive NATs require a TURN relay; no TURN service is configured yet. Camera/microphone require HTTPS and user permission.
- Gift coins are an in-app ledger only. No real-money coin purchases, payment processor, creator cash-out or payout verification is connected. The current creator-earnings credit is a placeholder accounting rule, not withdrawable money.
- Storage upload is configured for posts and avatars. Review moderation, retention, reporting and takedown workflows before opening public uploads at scale.
- Search currently covers member/creator profile discovery; a licensed worldwide music catalogue and third-party entertainment-video catalogue are not connected.
- Dating is not a public matching product; keep it private until the product, age assurance, safety and legal requirements are reviewed.
- Privacy policy, terms, community standards, moderation operations, regional legal review and a production security review are still required.
- A passing GitHub build verifies compilation only. It does not prove production deployment or real-device functionality.

## Build checks

GitHub Actions runs `npm run build` on pushes and pull requests to `main`. See the [Actions history](https://github.com/peterwilabatjnr93-sys/1Tok-Connect-/actions) for the latest result.
