import { savePainting } from "@/lib/actions/admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { PaintingForm } from "@/components/admin/painting-form";

export const dynamic = "force-dynamic";

export default async function NewPaintingPage() {
  const admin = createSupabaseAdminClient();
  const { data: categories } = await admin.from("categories").select("id, name").order("name");
  return (
    <div className="max-w-3xl">
      <h1 className="font-heading text-4xl">Add painting</h1>
      <PaintingForm
        action={async (formData) => {
          await savePainting(formData);
        }}
        categories={categories ?? []}
      />
    </div>
  );
}
