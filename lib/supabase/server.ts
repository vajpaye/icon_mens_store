import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  process.env.SUPABASE_URL ||
  "";

const ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  "";

const SERVICE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_SECRET_KEY ||
  "";

export function createServerClient() {
  if (!SUPABASE_URL || !ANON_KEY) {
    throw new Error(
      `Supabase env vars missing. Have: URL=${!!SUPABASE_URL} ANON=${!!ANON_KEY}. ` +
      `Check .env.local has NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.`
    );
  }
  return createClient(SUPABASE_URL, ANON_KEY);
}

export function createAdminClient() {
  if (!SUPABASE_URL || !SERVICE_KEY) {
    throw new Error(
      `Supabase admin env vars missing. Have: URL=${!!SUPABASE_URL} SERVICE_KEY=${!!SERVICE_KEY}. ` +
      `Check .env.local has NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.`
    );
  }
  return createClient(SUPABASE_URL, SERVICE_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
