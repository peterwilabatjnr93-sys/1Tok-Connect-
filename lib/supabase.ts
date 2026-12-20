import { createClient } from '@supabase/supabase-js'

// Use the verified 1Tok Connect Supabase project directly.
// These are public browser settings; access is still protected by Supabase RLS.
const SUPABASE_URL = 'https://ipwybzzhtceshwvevpzj.supabase.co'
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_9phI9w2M5bEsCad0CNAaHg_ROxFUZm1'

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
