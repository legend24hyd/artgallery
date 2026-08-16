-- Atelier Noor schema, RLS, inventory locking, and storage policies

create extension if not exists "pgcrypto";

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  role text not null default 'customer' check (role in ('admin', 'customer')),
  phone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  image_url text,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.paintings (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  short_description text not null,
  description text not null,
  price numeric(12,2) not null check (price >= 0),
  currency text not null default 'INR',
  category_id uuid references public.categories(id) on delete set null,
  medium text not null,
  dimensions text not null,
  width_cm numeric(8,2),
  height_cm numeric(8,2),
  orientation text not null default 'portrait' check (orientation in ('portrait', 'landscape', 'square')),
  year_created integer,
  artist_name text not null,
  status text not null default 'draft' check (status in ('draft', 'published', 'unpublished')),
  featured boolean not null default false,
  featured_order integer not null default 0,
  display_order integer not null default 0,
  tags text[] not null default '{}',
  seo_title text,
  seo_description text,
  framed boolean not null default false,
  frame_details text,
  shipping_info text,
  is_original boolean not null default true,
  inventory_quantity integer not null default 1 check (inventory_quantity >= 0),
  sold_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint original_inventory_chk check (not is_original or inventory_quantity <= 1)
);

create table if not exists public.painting_images (
  id uuid primary key default gen_random_uuid(),
  painting_id uuid not null references public.paintings(id) on delete cascade,
  image_url text not null,
  storage_path text,
  alt_text text,
  display_order integer not null default 0,
  is_primary boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  painting_id uuid references public.paintings(id) on delete set null,
  customer_name text not null,
  email text not null,
  phone text,
  message text not null,
  status text not null default 'new' check (status in ('new', 'contacted', 'in_progress', 'converted', 'closed')),
  internal_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.carts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  session_id text not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.cart_items (
  id uuid primary key default gen_random_uuid(),
  cart_id uuid not null references public.carts(id) on delete cascade,
  painting_id uuid not null references public.paintings(id) on delete cascade,
  quantity integer not null default 1 check (quantity > 0),
  created_at timestamptz not null default now(),
  unique (cart_id, painting_id)
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  customer_name text not null,
  email text not null,
  phone text not null,
  shipping_address jsonb not null,
  subtotal numeric(12,2) not null,
  shipping_amount numeric(12,2) not null,
  total numeric(12,2) not null,
  currency text not null default 'INR',
  payment_status text not null default 'pending' check (payment_status in ('pending', 'paid', 'failed', 'refunded', 'cancelled')),
  fulfillment_status text not null default 'pending' check (fulfillment_status in ('pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded')),
  payment_provider text not null default 'mock',
  payment_reference text,
  tracking_number text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  painting_id uuid references public.paintings(id) on delete set null,
  painting_title text not null,
  quantity integer not null,
  price numeric(12,2) not null,
  created_at timestamptz not null default now()
);

create table if not exists public.wishlist (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  painting_id uuid not null references public.paintings(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, painting_id)
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  message text not null,
  status text not null default 'new' check (status in ('new', 'read', 'archived')),
  created_at timestamptz not null default now()
);

create table if not exists public.gallery_settings (
  id integer primary key default 1 check (id = 1),
  gallery_name text not null,
  logo_url text,
  artist_name text not null,
  contact_email text not null,
  phone text,
  address text,
  currency text not null default 'INR',
  shipping_flat_rate numeric(12,2) not null default 2500,
  free_shipping_threshold numeric(12,2),
  socials jsonb not null default '{}'::jsonb,
  footer_text text,
  about jsonb not null default '{}'::jsonb,
  business_hours text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.submission_rate_limits (
  id uuid primary key default gen_random_uuid(),
  kind text not null,
  fingerprint text not null,
  created_at timestamptz not null default now()
);

create index if not exists paintings_status_idx on public.paintings (status);
create index if not exists paintings_display_order_idx on public.paintings (display_order);
create index if not exists paintings_featured_idx on public.paintings (featured, featured_order);
create index if not exists paintings_category_idx on public.paintings (category_id);
create index if not exists paintings_price_idx on public.paintings (price);
create index if not exists paintings_search_idx on public.paintings using gin (
  to_tsvector('simple', coalesce(title,'') || ' ' || coalesce(short_description,'') || ' ' || coalesce(description,'') || ' ' || coalesce(medium,'') || ' ' || coalesce(artist_name,''))
);
create index if not exists enquiries_status_idx on public.enquiries (status, created_at desc);
create index if not exists orders_created_idx on public.orders (created_at desc);
create index if not exists cart_items_painting_idx on public.cart_items (painting_id);
create index if not exists rate_limit_idx on public.submission_rate_limits (kind, fingerprint, created_at);

drop trigger if exists profiles_updated_at on public.profiles;
create trigger profiles_updated_at before update on public.profiles for each row execute function public.set_updated_at();
drop trigger if exists categories_updated_at on public.categories;
create trigger categories_updated_at before update on public.categories for each row execute function public.set_updated_at();
drop trigger if exists paintings_updated_at on public.paintings;
create trigger paintings_updated_at before update on public.paintings for each row execute function public.set_updated_at();
drop trigger if exists enquiries_updated_at on public.enquiries;
create trigger enquiries_updated_at before update on public.enquiries for each row execute function public.set_updated_at();
drop trigger if exists carts_updated_at on public.carts;
create trigger carts_updated_at before update on public.carts for each row execute function public.set_updated_at();
drop trigger if exists orders_updated_at on public.orders;
create trigger orders_updated_at before update on public.orders for each row execute function public.set_updated_at();
drop trigger if exists settings_updated_at on public.gallery_settings;
create trigger settings_updated_at before update on public.gallery_settings for each row execute function public.set_updated_at();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'role', 'customer')
  )
  on conflict (id) do update set email = excluded.email;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Checkout with row locks so two buyers cannot purchase the same original.
create or replace function public.place_order(
  p_cart_id uuid,
  p_customer_name text,
  p_email text,
  p_phone text,
  p_shipping_address jsonb,
  p_user_id uuid default null,
  p_payment_provider text default 'mock'
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order_id uuid;
  v_subtotal numeric(12,2) := 0;
  v_shipping numeric(12,2) := 2500;
  v_threshold numeric(12,2);
  v_currency text := 'INR';
  v_item record;
  v_painting public.paintings%rowtype;
  v_count integer := 0;
  v_payment_status text := 'pending';
  v_fulfillment text := 'pending';
  v_reference text;
begin
  perform pg_advisory_xact_lock(hashtext(p_cart_id::text));

  select shipping_flat_rate, free_shipping_threshold, currency
    into v_shipping, v_threshold, v_currency
  from public.gallery_settings
  where id = 1;

  if v_shipping is null then
    v_shipping := 2500;
  end if;

  for v_item in
    select * from public.cart_items where cart_id = p_cart_id
  loop
    select * into v_painting
    from public.paintings
    where id = v_item.painting_id
    for update;

    if not found then
      raise exception 'PAINTING_NOT_FOUND';
    end if;

    if v_painting.status <> 'published' or v_painting.sold_at is not null or v_painting.inventory_quantity < v_item.quantity then
      raise exception 'PAINTING_UNAVAILABLE:%', v_painting.title;
    end if;

    if v_painting.is_original and v_item.quantity <> 1 then
      raise exception 'ORIGINAL_QTY_INVALID';
    end if;

    v_subtotal := v_subtotal + (v_painting.price * v_item.quantity);
    v_count := v_count + 1;
  end loop;

  if v_count = 0 then
    raise exception 'CART_EMPTY';
  end if;

  if v_threshold is not null and v_subtotal >= v_threshold then
    v_shipping := 0;
  end if;

  if p_payment_provider = 'mock' then
    v_payment_status := 'paid';
    v_fulfillment := 'processing';
    v_reference := 'mock_' || gen_random_uuid()::text;
  end if;

  insert into public.orders (
    user_id, customer_name, email, phone, shipping_address,
    subtotal, shipping_amount, total, currency,
    payment_status, fulfillment_status, payment_provider, payment_reference
  ) values (
    p_user_id, p_customer_name, p_email, p_phone, p_shipping_address,
    v_subtotal, v_shipping, v_subtotal + v_shipping, coalesce(v_currency, 'INR'),
    v_payment_status, v_fulfillment, p_payment_provider, v_reference
  ) returning id into v_order_id;

  for v_item in
    select ci.*, p.price as live_price, p.title as live_title, p.is_original
    from public.cart_items ci
    join public.paintings p on p.id = ci.painting_id
    where ci.cart_id = p_cart_id
  loop
    insert into public.order_items (order_id, painting_id, painting_title, quantity, price)
    values (v_order_id, v_item.painting_id, v_item.live_title, v_item.quantity, v_item.live_price);

    update public.paintings
      set inventory_quantity = inventory_quantity - v_item.quantity,
          sold_at = case
            when is_original or inventory_quantity - v_item.quantity <= 0 then now()
            else sold_at
          end
      where id = v_item.painting_id;
  end loop;

  delete from public.cart_items where cart_id = p_cart_id;

  return jsonb_build_object(
    'order_id', v_order_id,
    'subtotal', v_subtotal,
    'shipping', v_shipping,
    'total', v_subtotal + v_shipping,
    'payment_status', v_payment_status,
    'payment_reference', v_reference
  );
end;
$$;

revoke all on function public.place_order(uuid, text, text, text, jsonb, uuid, text) from public, anon, authenticated;
grant execute on function public.place_order(uuid, text, text, text, jsonb, uuid, text) to service_role;

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.paintings enable row level security;
alter table public.painting_images enable row level security;
alter table public.enquiries enable row level security;
alter table public.carts enable row level security;
alter table public.cart_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.wishlist enable row level security;
alter table public.contact_messages enable row level security;
alter table public.gallery_settings enable row level security;
alter table public.submission_rate_limits enable row level security;

-- Profiles
create policy "profiles_select_own_or_admin" on public.profiles
  for select using (auth.uid() = id or public.is_admin());
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id and role = (select role from public.profiles where id = auth.uid()));
create policy "profiles_admin_all" on public.profiles
  for all using (public.is_admin()) with check (public.is_admin());

-- Public catalog
create policy "categories_public_read" on public.categories for select using (true);
create policy "categories_admin_write" on public.categories for all using (public.is_admin()) with check (public.is_admin());

create policy "paintings_public_read" on public.paintings
  for select using (status = 'published' or public.is_admin());
create policy "paintings_admin_write" on public.paintings
  for all using (public.is_admin()) with check (public.is_admin());

create policy "painting_images_public_read" on public.painting_images
  for select using (
    public.is_admin() or exists (
      select 1 from public.paintings p
      where p.id = painting_id and p.status = 'published'
    )
  );
create policy "painting_images_admin_write" on public.painting_images
  for all using (public.is_admin()) with check (public.is_admin());

create policy "settings_public_read" on public.gallery_settings for select using (true);
create policy "settings_admin_write" on public.gallery_settings
  for all using (public.is_admin()) with check (public.is_admin());

-- Enquiries / contact: insert only for public
create policy "enquiries_insert_public" on public.enquiries for insert with check (true);
create policy "enquiries_admin_read" on public.enquiries for select using (public.is_admin());
create policy "enquiries_admin_update" on public.enquiries for update using (public.is_admin());
create policy "enquiries_admin_delete" on public.enquiries for delete using (public.is_admin());

create policy "contact_insert_public" on public.contact_messages for insert with check (true);
create policy "contact_admin_all" on public.contact_messages for all using (public.is_admin()) with check (public.is_admin());

-- Carts: managed primarily via service role on the server. Authenticated users may read their own.
create policy "carts_own_select" on public.carts for select using (user_id = auth.uid() or public.is_admin());
create policy "cart_items_own_select" on public.cart_items
  for select using (
    public.is_admin() or exists (
      select 1 from public.carts c where c.id = cart_id and c.user_id = auth.uid()
    )
  );

create policy "orders_own_or_admin" on public.orders
  for select using (user_id = auth.uid() or public.is_admin());
create policy "orders_admin_update" on public.orders
  for update using (public.is_admin()) with check (public.is_admin());
create policy "order_items_own_or_admin" on public.order_items
  for select using (
    public.is_admin() or exists (
      select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()
    )
  );

create policy "wishlist_own" on public.wishlist
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "wishlist_admin_read" on public.wishlist
  for select using (public.is_admin());

create policy "rate_limits_admin_read" on public.submission_rate_limits
  for select using (public.is_admin());

insert into storage.buckets (id, name, public)
values ('paintings', 'paintings', true)
on conflict (id) do nothing;

create policy "painting_images_public_select"
  on storage.objects for select
  using (bucket_id = 'paintings');

create policy "painting_images_admin_insert"
  on storage.objects for insert
  with check (bucket_id = 'paintings' and public.is_admin());

create policy "painting_images_admin_update"
  on storage.objects for update
  using (bucket_id = 'paintings' and public.is_admin());

create policy "painting_images_admin_delete"
  on storage.objects for delete
  using (bucket_id = 'paintings' and public.is_admin());
