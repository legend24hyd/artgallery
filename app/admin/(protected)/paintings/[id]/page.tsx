import { notFound } from "next/navigation";
import { savePainting } from "@/lib/actions/admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { PaintingForm } from "@/components/admin/painting-form";
import { ImageUploader } from "@/components/admin/image-uploader";
import type { Painting, PaintingImage } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function EditPaintingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const admin = createSupabaseAdminClient();
  const [{ data: painting }, { data: categories }, { data: images }] = await Promise.all([
    admin.from("paintings").select("*").eq("id", id).maybeSingle(),
    admin.from("categories").select("id, name").order("name"),
    admin.from("painting_images").select("*").eq("painting_id", id).order("display_order"),
  ]);
  if (!painting) notFound();
  return (
    <div className="max-w-3xl">
      <h1 className="font-heading text-4xl">Edit painting</h1>
      <ImageUploader paintingId={id} images={(images ?? []) as PaintingImage[]} />
      <PaintingForm
        action={async (formData) => {
          await savePainting(formData);
        }}
        painting={painting as Painting}
        categories={categories ?? []}
      />
    </div>
  );
}
