"use client";

import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { placeOrder } from "@/lib/actions/checkout";
import { checkoutSchema } from "@/lib/validations";
import type { z } from "zod";

type Values = z.infer<typeof checkoutSchema>;

export function CheckoutForm() {
  const [pending, start] = useTransition();
  const form = useForm<Values>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      address: { line1: "", line2: "", city: "", state: "", country: "India", postal_code: "" },
    },
  });

  return (
    <form
      className="grid gap-4"
      onSubmit={form.handleSubmit((values) => {
        start(async () => {
          const result = await placeOrder(values);
          if (result?.error) toast.error(result.error);
        });
      })}
    >
      <Field label="Full name" id="fullName" error={form.formState.errors.fullName?.message}>
        <Input id="fullName" autoComplete="name" {...form.register("fullName")} />
      </Field>
      <Field label="Email" id="email" error={form.formState.errors.email?.message}>
        <Input id="email" type="email" autoComplete="email" {...form.register("email")} />
      </Field>
      <Field label="Phone" id="phone" error={form.formState.errors.phone?.message}>
        <Input id="phone" type="tel" autoComplete="tel" {...form.register("phone")} />
      </Field>
      <Field label="Address" id="line1" error={form.formState.errors.address?.line1?.message}>
        <Input id="line1" autoComplete="address-line1" {...form.register("address.line1")} />
      </Field>
      <Field label="Apartment, suite (optional)" id="line2">
        <Input id="line2" autoComplete="address-line2" {...form.register("address.line2")} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="City" id="city" error={form.formState.errors.address?.city?.message}>
          <Input id="city" autoComplete="address-level2" {...form.register("address.city")} />
        </Field>
        <Field label="State" id="state" error={form.formState.errors.address?.state?.message}>
          <Input id="state" autoComplete="address-level1" {...form.register("address.state")} />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Country" id="country" error={form.formState.errors.address?.country?.message}>
          <Input id="country" autoComplete="country-name" {...form.register("address.country")} />
        </Field>
        <Field label="Postal code" id="postal" error={form.formState.errors.address?.postal_code?.message}>
          <Input id="postal" autoComplete="postal-code" {...form.register("address.postal_code")} />
        </Field>
      </div>
      <p className="text-sm text-muted-foreground">
        Payment is processed through a provider abstraction. In development, mock checkout confirms the order without collecting card details.
      </p>
      <Button type="submit" disabled={pending}>
        {pending ? "Placing order…" : "Place order"}
      </Button>
    </form>
  );
}

function Field({
  label,
  id,
  error,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}
