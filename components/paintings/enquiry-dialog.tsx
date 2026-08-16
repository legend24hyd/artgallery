"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitEnquiry } from "@/lib/actions/enquiry";
import { enquirySchema } from "@/lib/validations";
import type { z } from "zod";

type Values = z.infer<typeof enquirySchema>;

export function EnquiryDialog({
  paintingId,
  paintingTitle,
  triggerClassName,
}: {
  paintingId: string;
  paintingTitle: string;
  triggerClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const [pending, start] = useTransition();
  const form = useForm<Values>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      paintingId,
      customerName: "",
      email: "",
      phone: "",
      message: `I am interested in purchasing “${paintingTitle}”. Please contact me with more details.`,
    },
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline" className={triggerClassName} />}>Enquire</DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Enquire about this work</DialogTitle>
          <DialogDescription>
            A private note to the studio regarding <span className="text-foreground">{paintingTitle}</span>.
          </DialogDescription>
        </DialogHeader>
        <form
          className="grid gap-4"
          onSubmit={form.handleSubmit((values) => {
            start(async () => {
              const result = await submitEnquiry({ ...values, paintingId });
              if (result.error) toast.error(result.error);
              else {
                toast.success(result.message);
                setOpen(false);
                form.reset();
              }
            });
          })}
        >
          <div className="grid gap-2">
            <Label htmlFor="customerName">Name</Label>
            <Input id="customerName" autoComplete="name" {...form.register("customerName")} />
            {form.formState.errors.customerName ? (
              <p className="text-sm text-destructive">{form.formState.errors.customerName.message}</p>
            ) : null}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" autoComplete="email" {...form.register("email")} />
            {form.formState.errors.email ? (
              <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
            ) : null}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" type="tel" autoComplete="tel" {...form.register("phone")} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" rows={5} {...form.register("message")} />
            {form.formState.errors.message ? (
              <p className="text-sm text-destructive">{form.formState.errors.message.message}</p>
            ) : null}
          </div>
          <Button type="submit" disabled={pending}>
            {pending ? "Sending…" : "Send enquiry"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
