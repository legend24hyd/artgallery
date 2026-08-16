import { deleteCategory, saveCategory } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
  const admin = createSupabaseAdminClient();
  const { data } = await admin.from("categories").select("*").order("display_order");

  return (
    <div>
      <h1 className="font-heading text-4xl">Categories</h1>
      <form
        action={async (formData) => {
          await saveCategory(formData);
        }}
        className="mt-8 grid max-w-xl gap-3"
      >
        <Input name="name" placeholder="Name" required />
        <Input name="slug" placeholder="slug" />
        <Textarea name="description" placeholder="Description" />
        <Input name="image_url" placeholder="Image URL" />
        <Button type="submit">Add category</Button>
      </form>
      <ul className="mt-10 divide-y">
        {(data ?? []).map((category) => (
          <li key={category.id} className="flex flex-col gap-3 py-6 sm:flex-row sm:items-start">
            <form
              action={async (formData) => {
                await saveCategory(formData);
              }}
              className="grid flex-1 gap-2 sm:grid-cols-2"
            >
              <input type="hidden" name="id" value={category.id} />
              <Input name="name" defaultValue={category.name} />
              <Input name="slug" defaultValue={category.slug} />
              <Textarea name="description" defaultValue={category.description ?? ""} className="sm:col-span-2" />
              <Input name="image_url" defaultValue={category.image_url ?? ""} className="sm:col-span-2" />
              <Button type="submit" variant="secondary">
                Save
              </Button>
            </form>
            <form action={async () => { "use server"; await deleteCategory(category.id); }}>
              <Button type="submit" variant="destructive">
                Delete
              </Button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
