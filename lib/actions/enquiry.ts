"use server";

import { headers } from "next/headers";
import { enquirySchema } from "@/lib/validations";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { notifyNewEnquiry } from "@/lib/notifications/email";

const WINDOW_MINUTES = 15;
const MAX_SUBMISSIONS = 5;

export async function submitEnquiry(input: unknown) {
  if (!isSupabaseConfigured()) return { error: "The gallery database is not connected yet." };
  const parsed = enquirySchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check the form and try again." };
  }

  const admin = createSupabaseAdminClient();
  const hdrs = await headers();
  const fingerprint = hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() || hdrs.get("x-real-ip") || "unknown";
  const since = new Date(Date.now() - WINDOW_MINUTES * 60 * 1000).toISOString();
  const { count } = await admin
    .from("submission_rate_limits")
    .select("id", { count: "exact", head: true })
    .eq("kind", "enquiry")
    .eq("fingerprint", fingerprint)
    .gte("created_at", since);
  if ((count ?? 0) >= MAX_SUBMISSIONS) {
    return { error: "Too many enquiries from this network. Please try again later." };
  }

  const { data: painting } = await admin
    .from("paintings")
    .select("id, title")
    .eq("id", parsed.data.paintingId)
    .maybeSingle();
  if (!painting) return { error: "The selected painting is no longer available." };

  const { error } = await admin.from("enquiries").insert({
    painting_id: parsed.data.paintingId,
    customer_name: parsed.data.customerName,
    email: parsed.data.email,
    phone: parsed.data.phone || null,
    message: parsed.data.message,
    status: "new",
  });
  if (error) return { error: "Your enquiry could not be sent. Please try again." };

  await admin.from("submission_rate_limits").insert({
    kind: "enquiry",
    fingerprint,
  });
  await notifyNewEnquiry({ email: parsed.data.email, paintingTitle: painting.title });
  return { success: true, message: "Your enquiry has been submitted successfully." };
}
