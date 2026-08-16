import type { GallerySettings } from "@/types/database";

export const fallbackSettings: GallerySettings = {
  id: 1,
  gallery_name: "Atelier Noor",
  logo_url: null,
  artist_name: "Noor Rahman",
  contact_email: "studio@ateliernoor.art",
  phone: "+91 40 0000 1847",
  address: "Studio 4, Banjara Hills, Hyderabad, India",
  currency: "INR",
  shipping_flat_rate: 2500,
  free_shipping_threshold: 150000,
  socials: {
    instagram: "https://instagram.com/ateliernoor",
    pinterest: "https://pinterest.com/ateliernoor",
  },
  footer_text: "Original paintings, offered with care. Hyderabad / worldwide.",
  about: {
    biography:
      "Noor Rahman paints from a south-facing studio in Hyderabad. Connect Supabase and load gallery settings to replace this placeholder copy.",
    philosophy:
      "A painting should be quiet enough to live with. Colour is a form of hospitality.",
    studio: "Studio visits are by appointment.",
    exhibitions: "Exhibition history is managed in Admin → Settings.",
    portrait_url: "https://picsum.photos/seed/noor-rahman/900/1200",
  },
  business_hours: "Tuesday–Saturday, 11:00–18:00 IST.",
  created_at: new Date(0).toISOString(),
  updated_at: new Date(0).toISOString(),
};

export async function getSettings(): Promise<GallerySettings> {
  const { isSupabaseConfigured } = await import("@/lib/supabase/config");
  if (!isSupabaseConfigured()) return fallbackSettings;
  try {
    const { createSupabaseServerClient } = await import("@/lib/supabase/server");
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.from("gallery_settings").select("*").eq("id", 1).maybeSingle();
    if (error || !data) return fallbackSettings;
    return data as GallerySettings;
  } catch {
    return fallbackSettings;
  }
}
