import { createClient } from '@supabase/supabase-js'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// This client must only ever use a Supabase publishable/legacy anon key.
// Never expose a service_role or secret key through a NEXT_PUBLIC variable.
export const supabase = url && key ? createClient(url, key) : null
