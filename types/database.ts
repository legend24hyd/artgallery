export type UserRole = "admin" | "customer";

export type PaintingStatus = "draft" | "published" | "unpublished";

export type EnquiryStatus =
  | "new"
  | "contacted"
  | "in_progress"
  | "converted"
  | "closed";

export type PaymentStatus =
  | "pending"
  | "paid"
  | "failed"
  | "refunded"
  | "cancelled";

export type FulfillmentStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";

export type Orientation = "portrait" | "landscape" | "square";

export type ContactStatus = "new" | "read" | "archived";

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  role: UserRole;
  phone: string | null;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface Painting {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  description: string;
  price: number;
  currency: string;
  category_id: string | null;
  medium: string;
  dimensions: string;
  width_cm: number | null;
  height_cm: number | null;
  orientation: Orientation;
  year_created: number | null;
  artist_name: string;
  status: PaintingStatus;
  featured: boolean;
  featured_order: number;
  display_order: number;
  tags: string[];
  seo_title: string | null;
  seo_description: string | null;
  framed: boolean;
  frame_details: string | null;
  shipping_info: string | null;
  is_original: boolean;
  inventory_quantity: number;
  sold_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface PaintingImage {
  id: string;
  painting_id: string;
  image_url: string;
  storage_path: string | null;
  alt_text: string | null;
  display_order: number;
  is_primary: boolean;
  created_at: string;
}

export interface PaintingWithRelations extends Painting {
  category: Category | null;
  images: PaintingImage[];
}

export interface Enquiry {
  id: string;
  painting_id: string | null;
  customer_name: string;
  email: string;
  phone: string | null;
  message: string;
  status: EnquiryStatus;
  internal_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Cart {
  id: string;
  user_id: string | null;
  session_id: string;
  created_at: string;
  updated_at: string;
}

export interface CartItem {
  id: string;
  cart_id: string;
  painting_id: string;
  quantity: number;
  created_at: string;
}

export interface ShippingAddress {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  country: string;
  postal_code: string;
}

export interface Order {
  id: string;
  user_id: string | null;
  customer_name: string;
  email: string;
  phone: string;
  shipping_address: ShippingAddress;
  subtotal: number;
  shipping_amount: number;
  total: number;
  currency: string;
  payment_status: PaymentStatus;
  fulfillment_status: FulfillmentStatus;
  payment_provider: string;
  payment_reference: string | null;
  tracking_number: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  painting_id: string | null;
  painting_title: string;
  quantity: number;
  price: number;
  created_at: string;
}

export interface GallerySettings {
  id: number;
  gallery_name: string;
  logo_url: string | null;
  artist_name: string;
  contact_email: string;
  phone: string | null;
  address: string | null;
  currency: string;
  shipping_flat_rate: number;
  free_shipping_threshold: number | null;
  socials: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
    pinterest?: string;
  };
  footer_text: string | null;
  about: {
    biography: string;
    philosophy: string;
    studio: string;
    exhibitions: string;
    portrait_url: string | null;
  };
  business_hours: string | null;
  created_at: string;
  updated_at: string;
}

export interface WishlistItem {
  id: string;
  user_id: string;
  painting_id: string;
  created_at: string;
}

export type GallerySort =
  | "featured"
  | "newest"
  | "price_asc"
  | "price_desc"
  | "name_asc";

export interface GalleryQuery {
  page: number;
  pageSize: number;
  search?: string;
  category?: string;
  medium?: string;
  availability?: "available" | "sold" | "all";
  orientation?: Orientation;
  minPrice?: number;
  maxPrice?: number;
  sort?: GallerySort;
  featuredOnly?: boolean;
}
