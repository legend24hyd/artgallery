"use client";

import Image from "next/image";
import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { deletePaintingImage, setPrimaryImage, uploadPaintingImage } from "@/lib/actions/admin";
import type { PaintingImage } from "@/types/database";

export function ImageUploader({ paintingId, images }: { paintingId: string; images: PaintingImage[] }) {
  const [pending, start] = useTransition();

  return (
    <section className="mt-8">
      <h2 className="font-heading text-2xl">Images</h2>
      <form
        className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end"
        onSubmit={(e) => {
          e.preventDefault();
          const form = new FormData(e.currentTarget);
          form.set("paintingId", paintingId);
          start(async () => {
            const result = await uploadPaintingImage(form);
            if (result.error) toast.error(result.error);
            else toast.success("Image uploaded.");
            e.currentTarget.reset();
          });
        }}
      >
        <Input type="file" name="file" accept="image/jpeg,image/png,image/webp,image/avif" required />
        <Input name="alt" placeholder="Alt text" />
        <Button type="submit" disabled={pending}>
          {pending ? "Uploading…" : "Upload"}
        </Button>
      </form>
      <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {images.map((image) => (
          <li key={image.id} className="space-y-2">
            <Image src={image.image_url} alt={image.alt_text || ""} width={400} height={400} className="aspect-square object-cover" />
            <p className="text-xs">{image.is_primary ? "Primary" : "Gallery"}</p>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  start(async () => {
                    await setPrimaryImage(image.id, paintingId);
                  })
                }
              >
                Primary
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() =>
                  start(async () => {
                    await deletePaintingImage(image.id, paintingId);
                  })
                }
              >
                Delete
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
