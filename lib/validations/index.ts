import { z } from "zod";

const emptyToUndef = (value: unknown) =>
  value === "" || value === null || value === undefined ? undefined : value;

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(60).default(20),
});

export const galleryQuerySchema = paginationSchema.extend({
  search: z.preprocess(emptyToUndef, z.string().trim().max(120).optional()),
  category: z.preprocess(emptyToUndef, z.string().trim().max(80).optional()),
  medium: z.preprocess(emptyToUndef, z.string().trim().max(80).optional()),
  availability: z.preprocess(
    emptyToUndef,
    z.enum(["available", "sold", "all"]).optional(),
  ),
  orientation: z.preprocess(
    emptyToUndef,
    z.enum(["portrait", "landscape", "square"]).optional(),
  ),
  minPrice: z.preprocess(emptyToUndef, z.coerce.number().min(0).optional()),
  maxPrice: z.preprocess(emptyToUndef, z.coerce.number().min(0).optional()),
  sort: z.preprocess(
    emptyToUndef,
    z.enum(["featured", "newest", "price_asc", "price_desc", "name_asc"]).optional(),
  ),
});

export const enquirySchema = z.object({
  paintingId: z.string().uuid(),
  customerName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().min(7).max(30).optional().or(z.literal("")),
  message: z.string().trim().min(10).max(4000),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  message: z.string().trim().min(10).max(4000),
});

export const shippingAddressSchema = z.object({
  line1: z.string().trim().min(3).max(200),
  line2: z.string().trim().max(200).optional().or(z.literal("")),
  city: z.string().trim().min(2).max(80),
  state: z.string().trim().min(2).max(80),
  country: z.string().trim().min(2).max(80),
  postal_code: z.string().trim().min(3).max(20),
});

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().min(7).max(30),
  address: shippingAddressSchema,
});

export const paintingFormSchema = z.object({
  title: z.string().trim().min(2).max(160),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(180)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use a lowercase kebab-case slug"),
  short_description: z.string().trim().min(10).max(280),
  description: z.string().trim().min(20).max(12000),
  price: z.coerce.number().positive(),
  currency: z.string().trim().min(3).max(3).default("INR"),
  category_id: z.string().uuid().nullable().optional(),
  medium: z.string().trim().min(2).max(80),
  dimensions: z.string().trim().min(2).max(80),
  width_cm: z.coerce.number().positive().nullable().optional(),
  height_cm: z.coerce.number().positive().nullable().optional(),
  orientation: z.enum(["portrait", "landscape", "square"]),
  year_created: z.coerce.number().int().min(1400).max(2100).nullable().optional(),
  artist_name: z.string().trim().min(2).max(120),
  status: z.enum(["draft", "published", "unpublished"]),
  featured: z.boolean().default(false),
  tags: z.array(z.string().trim().min(1).max(40)).default([]),
  seo_title: z.string().trim().max(70).nullable().optional(),
  seo_description: z.string().trim().max(160).nullable().optional(),
  framed: z.boolean().default(false),
  frame_details: z.string().trim().max(400).nullable().optional(),
  shipping_info: z.string().trim().max(800).nullable().optional(),
  is_original: z.boolean().default(true),
  inventory_quantity: z.coerce.number().int().min(0).max(999).default(1),
});

export const categoryFormSchema = z.object({
  name: z.string().trim().min(2).max(80),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  description: z.string().trim().max(800).optional().or(z.literal("")),
  image_url: z.string().url().optional().or(z.literal("")),
});

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(8).max(120),
});

export const settingsSchema = z.object({
  gallery_name: z.string().trim().min(2).max(120),
  logo_url: z.string().url().optional().or(z.literal("")),
  artist_name: z.string().trim().min(2).max(120),
  contact_email: z.string().trim().email(),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  address: z.string().trim().max(400).optional().or(z.literal("")),
  currency: z.string().trim().min(3).max(3),
  shipping_flat_rate: z.coerce.number().min(0),
  free_shipping_threshold: z.coerce.number().min(0).nullable().optional(),
  footer_text: z.string().trim().max(400).optional().or(z.literal("")),
  business_hours: z.string().trim().max(400).optional().or(z.literal("")),
  instagram: z.string().url().optional().or(z.literal("")),
  facebook: z.string().url().optional().or(z.literal("")),
  twitter: z.string().url().optional().or(z.literal("")),
  pinterest: z.string().url().optional().or(z.literal("")),
  biography: z.string().trim().min(20).max(8000),
  philosophy: z.string().trim().min(20).max(4000),
  studio: z.string().trim().min(10).max(4000),
  exhibitions: z.string().trim().min(10).max(4000),
  portrait_url: z.string().url().optional().or(z.literal("")),
});

export const enquiryStatusSchema = z.enum([
  "new",
  "contacted",
  "in_progress",
  "converted",
  "closed",
]);

export const fulfillmentStatusSchema = z.enum([
  "pending",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
  "refunded",
]);

export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
] as const;

export const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

export function assertValidImageUpload(file: File) {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type as (typeof ALLOWED_IMAGE_TYPES)[number])) {
    throw new Error("Please upload a JPEG, PNG, WebP, or AVIF image.");
  }
  if (file.size > MAX_IMAGE_BYTES) {
    throw new Error("Images must be 8MB or smaller.");
  }
}
