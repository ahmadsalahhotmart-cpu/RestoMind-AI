import "server-only";

import { createClient } from "@supabase/supabase-js";

import { supabase } from "@/lib/env";

export const supabaseServer = createClient(supabase.url, supabase.serviceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});