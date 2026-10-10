import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Server-only database access. These variables are NOT prefixed with NEXT_PUBLIC_,
 * so Next.js never ships them to the browser. Only import this file from server code
 * (route handlers, server components).
 */

export function getServerSupabase(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SECRET_KEY?.trim();
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function getHashSalt(): string | null {
  const salt = process.env.INQUIRY_HASH_SALT?.trim();
  return salt && salt.length >= 16 ? salt : null;
}
