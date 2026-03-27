import { NextResponse } from "next/server";

// DELETE THIS FILE BEFORE PRODUCTION
export async function GET() {
  // Show all Supabase-related env vars (masked for security)
  const envVars = [
    "NEXT_PUBLIC_SUPABASE_URL",
    "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    "SUPABASE_URL",
    "SUPABASE_ANON_KEY",
    "SUPABASE_SERVICE_ROLE_KEY",
    "SUPABASE_SECRET_KEY",
    "ADMIN_PASSWORD",
  ].reduce((acc, key) => {
    const val = process.env[key];
    acc[key] = val
      ? `✓ set (${val.slice(0, 8)}…)`
      : "✗ NOT SET";
    return acc;
  }, {} as Record<string, string>);

  // Try a DB query
  let dbResult: Record<string, unknown> = {};
  try {
    const { createClient } = await import("@supabase/supabase-js");
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;

    if (!url || !key) {
      dbResult = { status: "SKIPPED", reason: "URL or ANON_KEY not set" };
    } else {
      const sb = createClient(url, key);
      const { data, error, count } = await sb
        .from("products")
        .select("id, name, price", { count: "exact" })
        .limit(3);
      dbResult = {
        status: error ? "ERROR" : "OK",
        error: error?.message ?? null,
        count,
        sample: data ?? [],
      };
    }
  } catch (e) {
    dbResult = { status: "EXCEPTION", error: e instanceof Error ? e.message : String(e) };
  }

  return NextResponse.json({ env: envVars, db: dbResult }, { status: 200 });
}
