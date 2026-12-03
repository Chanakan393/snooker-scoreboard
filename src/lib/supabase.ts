import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://kmsfikvfazdbcrjsrphq.supabase.co';

const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  'sb_publishable_cGN7U3jODPoUu8vFB9pIXw_VY_5Ht2_';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);