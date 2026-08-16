"use server";

import { headers } from "next/headers";
import { contactSchema } from "@/lib/validations";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/notifications/email";

export async function submitContact(input: unknown) {
  if (!isSupabaseConfigured()) return { error: "The gallery database is not connected yet." };
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check the form and try again." };
  }
  const admin = createSupabaseAdminClient();
  const hdrs = await headers();
  const fingerprint = hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const since = new Date(Date.now() - 15 * 60 * 1000).toISOString();
  const { count } = await admin
    .from("submission_rate_limits")
    .select("id", { count: "exact", head: true })
    .eq("kind", "contact")
    .eq("fingerprint", fingerprint)
    .gte("created_at", since);
  if ((count ?? 0) >= 5) return { error: "Too many messages. Please try again later." };

  const { error } = await admin.from("contact_messages").insert({
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone || null,
    message: parsed.data.message,
    status: "new",
  });
  if (error) return { error: "Your message could not be sent." };
  await admin.from("submission_rate_limits").insert({ kind: "contact", fingerprint });
  await sendEmail({
    to: process.env.EMAIL_FROM ?? parsed.data.email,
    subject: `Studio message from ${parsed.data.name}`,
    text: parsed.data.message,
  });
  return { success: true, message: "Thank you. We will reply as soon as we can." };
}
