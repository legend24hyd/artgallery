import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Painting } from "@/types/database";

export function PaintingForm({
  action,
  painting,
  categories,
}: {
  action: (formData: FormData) => Promise<void>;
  painting?: Painting;
  categories: { id: string; name: string }[];
}) {
  return (
    <form action={action} className="mt-8 grid gap-4">
      {painting ? <input type="hidden" name="id" value={painting.id} /> : null}
      <Field label="Name" htmlFor="title">
        <Input id="title" name="title" required defaultValue={painting?.title} />
      </Field>
      <Field label="Slug" htmlFor="slug">
        <Input id="slug" name="slug" defaultValue={painting?.slug} placeholder="generated-from-title" />
      </Field>
      <Field label="Short description" htmlFor="short_description">
        <Textarea id="short_description" name="short_description" required defaultValue={painting?.short_description} />
      </Field>
      <Field label="Full description" htmlFor="description">
        <Textarea id="description" name="description" rows={8} required defaultValue={painting?.description} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Price" htmlFor="price">
          <Input id="price" name="price" type="number" min={0} step="1" required defaultValue={painting?.price} />
        </Field>
        <Field label="Currency" htmlFor="currency">
          <Input id="currency" name="currency" defaultValue={painting?.currency ?? "INR"} />
        </Field>
      </div>
      <Field label="Category" htmlFor="category_id">
        <select id="category_id" name="category_id" defaultValue={painting?.category_id ?? ""} className="h-8 rounded-lg border border-input bg-transparent px-2 text-sm">
          <option value="">None</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Medium" htmlFor="medium">
          <Input id="medium" name="medium" required defaultValue={painting?.medium} />
        </Field>
        <Field label="Dimensions" htmlFor="dimensions">
          <Input id="dimensions" name="dimensions" required defaultValue={painting?.dimensions} />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Width cm" htmlFor="width_cm">
          <Input id="width_cm" name="width_cm" type="number" defaultValue={painting?.width_cm ?? ""} />
        </Field>
        <Field label="Height cm" htmlFor="height_cm">
          <Input id="height_cm" name="height_cm" type="number" defaultValue={painting?.height_cm ?? ""} />
        </Field>
        <Field label="Orientation" htmlFor="orientation">
          <select id="orientation" name="orientation" defaultValue={painting?.orientation ?? "portrait"} className="h-8 rounded-lg border border-input bg-transparent px-2 text-sm">
            <option value="portrait">Portrait</option>
            <option value="landscape">Landscape</option>
            <option value="square">Square</option>
          </select>
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Year" htmlFor="year_created">
          <Input id="year_created" name="year_created" type="number" defaultValue={painting?.year_created ?? ""} />
        </Field>
        <Field label="Artist" htmlFor="artist_name">
          <Input id="artist_name" name="artist_name" required defaultValue={painting?.artist_name ?? "Noor Rahman"} />
        </Field>
      </div>
      <Field label="Status" htmlFor="status">
        <select id="status" name="status" defaultValue={painting?.status ?? "draft"} className="h-8 rounded-lg border border-input bg-transparent px-2 text-sm">
          <option value="draft">Draft</option>
          <option value="published">Published</option>
          <option value="unpublished">Unpublished</option>
        </select>
      </Field>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="featured" defaultChecked={painting?.featured} /> Featured
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="framed" defaultChecked={painting?.framed} /> Framed
      </label>
      <Field label="Frame details" htmlFor="frame_details">
        <Input id="frame_details" name="frame_details" defaultValue={painting?.frame_details ?? ""} />
      </Field>
      <Field label="Shipping information" htmlFor="shipping_info">
        <Textarea id="shipping_info" name="shipping_info" defaultValue={painting?.shipping_info ?? ""} />
      </Field>
      <Field label="Tags (comma separated)" htmlFor="tags">
        <Input id="tags" name="tags" defaultValue={painting?.tags?.join(", ")} />
      </Field>
      <Field label="SEO title" htmlFor="seo_title">
        <Input id="seo_title" name="seo_title" defaultValue={painting?.seo_title ?? ""} />
      </Field>
      <Field label="SEO description" htmlFor="seo_description">
        <Textarea id="seo_description" name="seo_description" defaultValue={painting?.seo_description ?? ""} />
      </Field>
      <Button type="submit">Save painting</Button>
    </form>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}
