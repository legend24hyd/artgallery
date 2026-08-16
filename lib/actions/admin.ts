"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdminUser } from "@/lib/auth/session";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  assertValidImageUpload,
  categoryFormSchema,
  enquiryStatusSchema,
  fulfillmentStatusSchema,
  paintingFormSchema,
  settingsSchema,
} from "@/lib/validations";
import { applyDisplayOrder } from "@/lib/commerce/rules";
import { slugify } from "@/lib/utils/format";

async function admin() {
  if (!isSupabaseConfigured()) throw new Error("Supabase is not configured.");
  await requireAdminUser();
  return createSupabaseAdminClient();
}

export async function savePainting(formData: FormData) {
  const client = await admin();
  const id = String(formData.get("id") || "");
  const tags = String(formData.get("tags") || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  const parsed = paintingFormSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug") || slugify(String(formData.get("title") || "")),
    short_description: formData.get("short_description"),
    description: formData.get("description"),
    price: formData.get("price"),
    currency: formData.get("currency") || "INR",
    category_id: formData.get("category_id") || null,
    medium: formData.get("medium"),
    dimensions: formData.get("dimensions"),
    width_cm: formData.get("width_cm") || null,
    height_cm: formData.get("height_cm") || null,
    orientation: formData.get("orientation"),
    year_created: formData.get("year_created") || null,
    artist_name: formData.get("artist_name"),
    status: formData.get("status"),
    featured: formData.get("featured") === "on",
    tags,
    seo_title: formData.get("seo_title") || null,
    seo_description: formData.get("seo_description") || null,
    framed: formData.get("framed") === "on",
    frame_details: formData.get("frame_details") || null,
    shipping_info: formData.get("shipping_info") || null,
    is_original: formData.get("is_original") !== "off",
    inventory_quantity: formData.get("inventory_quantity") || 1,
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Invalid painting." };

  const payload = {
    ...parsed.data,
    category_id: parsed.data.category_id || null,
  };

  if (id) {
    const { error } = await client.from("paintings").update(payload).eq("id", id);
    if (error) return { error: error.message };
  } else {
    const { data, error } = await client.from("paintings").insert(payload).select("id").single();
    if (error || !data) return { error: error?.message ?? "Could not create painting." };
    revalidatePath("/admin/paintings");
    redirect(`/admin/paintings/${data.id}`);
  }
  revalidatePath("/admin/paintings");
  revalidatePath("/");
  return { success: true, message: "Your painting has been published." };
}

export async function deletePainting(id: string) {
  const client = await admin();
  const { error } = await client.from("paintings").delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/admin/paintings");
  revalidatePath("/");
  return { success: true };
}

export async function setPaintingFlag(id: string, field: "featured" | "status" | "sold", value: string | boolean) {
  const client = await admin();
  const patch: Record<string, unknown> = {};
  if (field === "featured") patch.featured = Boolean(value);
  if (field === "status") patch.status = value;
  if (field === "sold") {
    patch.sold_at = value ? new Date().toISOString() : null;
    patch.inventory_quantity = value ? 0 : 1;
  }
  const { error } = await client.from("paintings").update(patch).eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/admin/paintings");
  revalidatePath("/");
  return { success: true };
}

export async function reorderPaintings(ids: string[], mode: "gallery" | "featured" = "gallery") {
  const client = await admin();
  const rows = applyDisplayOrder(ids);
  for (const row of rows) {
    const patch =
      mode === "featured"
        ? { featured_order: row.display_order, featured: true }
        : { display_order: row.display_order };
    const { error } = await client.from("paintings").update(patch).eq("id", row.id);
    if (error) return { error: error.message };
  }
  revalidatePath("/");
  revalidatePath("/admin/paintings/reorder");
  return { success: true };
}

export async function uploadPaintingImage(formData: FormData) {
  const client = await admin();
  const paintingId = String(formData.get("paintingId") || "");
  const file = formData.get("file");
  if (!paintingId || !(file instanceof File)) return { error: "Missing image." };
  assertValidImageUpload(file);
  const ext = file.name.split(".").pop() || "jpg";
  const path = `${paintingId}/${crypto.randomUUID()}.${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  const { error: uploadError } = await client.storage.from("paintings").upload(path, buffer, {
    contentType: file.type,
    upsert: false,
  });
  if (uploadError) return { error: uploadError.message };
  const { data: publicUrl } = client.storage.from("paintings").getPublicUrl(path);
  const { count } = await client
    .from("painting_images")
    .select("id", { count: "exact", head: true })
    .eq("painting_id", paintingId);
  const { error } = await client.from("painting_images").insert({
    painting_id: paintingId,
    image_url: publicUrl.publicUrl,
    storage_path: path,
    alt_text: String(formData.get("alt") || ""),
    display_order: count ?? 0,
    is_primary: (count ?? 0) === 0,
  });
  if (error) return { error: error.message };
  revalidatePath(`/admin/paintings/${paintingId}`);
  return { success: true };
}

export async function setPrimaryImage(imageId: string, paintingId: string) {
  const client = await admin();
  await client.from("painting_images").update({ is_primary: false }).eq("painting_id", paintingId);
  const { error } = await client.from("painting_images").update({ is_primary: true }).eq("id", imageId);
  if (error) return { error: error.message };
  revalidatePath(`/admin/paintings/${paintingId}`);
  return { success: true };
}

export async function deletePaintingImage(imageId: string, paintingId: string) {
  const client = await admin();
  const { data } = await client.from("painting_images").select("storage_path").eq("id", imageId).single();
  if (data?.storage_path) await client.storage.from("paintings").remove([data.storage_path]);
  const { error } = await client.from("painting_images").delete().eq("id", imageId);
  if (error) return { error: error.message };
  revalidatePath(`/admin/paintings/${paintingId}`);
  return { success: true };
}

export async function saveCategory(formData: FormData) {
  const client = await admin();
  const id = String(formData.get("id") || "");
  const parsed = categoryFormSchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug") || slugify(String(formData.get("name") || "")),
    description: formData.get("description") || "",
    image_url: formData.get("image_url") || "",
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Invalid category." };
  const payload = {
    name: parsed.data.name,
    slug: parsed.data.slug,
    description: parsed.data.description || null,
    image_url: parsed.data.image_url || null,
  };
  const { error } = id
    ? await client.from("categories").update(payload).eq("id", id)
    : await client.from("categories").insert(payload);
  if (error) return { error: error.message };
  revalidatePath("/admin/categories");
  return { success: true };
}

export async function deleteCategory(id: string) {
  const client = await admin();
  const { error } = await client.from("categories").delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/admin/categories");
  return { success: true };
}

export async function reorderCategories(ids: string[]) {
  const client = await admin();
  for (const row of applyDisplayOrder(ids)) {
    await client.from("categories").update({ display_order: row.display_order }).eq("id", row.id);
  }
  revalidatePath("/admin/categories");
  return { success: true };
}

export async function updateEnquiry(id: string, patch: { status?: string; internal_notes?: string }) {
  const client = await admin();
  if (patch.status) enquiryStatusSchema.parse(patch.status);
  const { error } = await client.from("enquiries").update(patch).eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/admin/enquiries");
  return { success: true };
}

export async function deleteEnquiry(id: string) {
  const client = await admin();
  const { error } = await client.from("enquiries").delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/admin/enquiries");
  return { success: true };
}

export async function updateOrder(id: string, patch: { fulfillment_status?: string; tracking_number?: string; notes?: string; payment_status?: string }) {
  const client = await admin();
  if (patch.fulfillment_status) fulfillmentStatusSchema.parse(patch.fulfillment_status);
  const { error } = await client.from("orders").update(patch).eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/admin/orders");
  return { success: true };
}

export async function saveSettings(formData: FormData) {
  const client = await admin();
  const parsed = settingsSchema.safeParse({
    gallery_name: formData.get("gallery_name"),
    logo_url: formData.get("logo_url") || "",
    artist_name: formData.get("artist_name"),
    contact_email: formData.get("contact_email"),
    phone: formData.get("phone") || "",
    address: formData.get("address") || "",
    currency: formData.get("currency"),
    shipping_flat_rate: formData.get("shipping_flat_rate"),
    free_shipping_threshold: formData.get("free_shipping_threshold") || null,
    footer_text: formData.get("footer_text") || "",
    business_hours: formData.get("business_hours") || "",
    instagram: formData.get("instagram") || "",
    facebook: formData.get("facebook") || "",
    twitter: formData.get("twitter") || "",
    pinterest: formData.get("pinterest") || "",
    biography: formData.get("biography"),
    philosophy: formData.get("philosophy"),
    studio: formData.get("studio"),
    exhibitions: formData.get("exhibitions"),
    portrait_url: formData.get("portrait_url") || "",
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Invalid settings." };
  const { error } = await client.from("gallery_settings").update({
    gallery_name: parsed.data.gallery_name,
    logo_url: parsed.data.logo_url || null,
    artist_name: parsed.data.artist_name,
    contact_email: parsed.data.contact_email,
    phone: parsed.data.phone || null,
    address: parsed.data.address || null,
    currency: parsed.data.currency,
    shipping_flat_rate: parsed.data.shipping_flat_rate,
    free_shipping_threshold: parsed.data.free_shipping_threshold || null,
    footer_text: parsed.data.footer_text || null,
    business_hours: parsed.data.business_hours || null,
    socials: {
      instagram: parsed.data.instagram || undefined,
      facebook: parsed.data.facebook || undefined,
      twitter: parsed.data.twitter || undefined,
      pinterest: parsed.data.pinterest || undefined,
    },
    about: {
      biography: parsed.data.biography,
      philosophy: parsed.data.philosophy,
      studio: parsed.data.studio,
      exhibitions: parsed.data.exhibitions,
      portrait_url: parsed.data.portrait_url || null,
    },
  }).eq("id", 1);
  if (error) return { error: error.message };
  revalidatePath("/", "layout");
  return { success: true, message: "Settings saved." };
}
