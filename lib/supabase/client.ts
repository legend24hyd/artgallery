import { createBrowserClient } from "@supabase/ssr";
import { requireSupabaseEnv } from "@/lib/supabase/config";

export function createBrowserSupabaseClient() {
  const { url, anon } = requireSupabaseEnv();
  return createBrowserClient(url, anon);
}
