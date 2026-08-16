# Atelier Noor — Art Gallery E-Commerce

A production-oriented Next.js gallery for selling original paintings. Catalog data lives in Supabase (PostgreSQL, Auth, Storage, RLS). Prices, inventory, and availability are enforced in the database, not in the browser.

## Stack

- Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui
- Supabase (Postgres, Auth, Storage, Row Level Security)
- React Hook Form + Zod
- Mock payment provider (swap for Stripe/Razorpay without rewriting checkout)

## Setup

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local` and fill in:

   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (server only)

3. In the Supabase SQL editor, run:

   - `supabase/migrations/0001_init.sql`
   - `supabase/seed.sql`

4. Create an Auth user, then promote it:

```sql
update public.profiles set role = 'admin' where email = 'you@studio.art';
```

5. `npm install` and `npm run dev`.

Without Supabase credentials the site still builds and renders chrome, about/contact copy, and empty-gallery states. Paintings, carts, enquiries, and admin require the database.

## Scripts

```bash
npm run dev
npm run test
npm run lint
npm run typecheck
npm run build
```

## Commerce rules

- Original paintings have quantity 1.
- Checkout calls `place_order`, which locks painting rows, reads live prices from Postgres, and marks sold works unavailable.
- Client-submitted prices are ignored.

## Payments

`PAYMENT_PROVIDER=mock` completes checkout without card data. `lib/payments/provider.ts` is the integration point for Stripe or Razorpay.
