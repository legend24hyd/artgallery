import { NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const ids = new URL(request.url).searchParams.get("ids")?.split(",").filter(Boolean) ?? [];
  if (!ids.length || !isSupabaseConfigured()) {
    return NextResponse.json({ paintings: [] });
  }
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from("paintings")
    .select("*, category:categories(*), images:painting_images(*)")
    .in("id", ids.slice(0, 40))
    .eq("status", "published");
  return NextResponse.json({ paintings: data ?? [] });
}
