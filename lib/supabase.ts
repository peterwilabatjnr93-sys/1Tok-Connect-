import { createClient } from '@supabase/supabase-js'

// Public Supabase project settings. The publishable key is designed for browser use;
// database access is still controlled by Supabase Row Level Security policies.
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://ipwybzzhtceshwvevpzj.supabase.co'
const SUPABASE_PUBLISHABLE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  'sb_publishable_9phI9w2M5bEsCad0CNAaHg_ROxFUZm1'

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
