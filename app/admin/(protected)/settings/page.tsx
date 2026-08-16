import { saveSettings } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getSettings } from "@/lib/data/settings";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const s = await getSettings();
  return (
    <div className="max-w-3xl">
      <h1 className="font-heading text-4xl">Settings</h1>
      <form
        action={async (formData) => {
          await saveSettings(formData);
        }}
        className="mt-8 grid gap-4"
      >
        <Field label="Gallery name" name="gallery_name" defaultValue={s.gallery_name} />
        <Field label="Logo URL" name="logo_url" defaultValue={s.logo_url ?? ""} />
        <Field label="Artist name" name="artist_name" defaultValue={s.artist_name} />
        <Field label="Contact email" name="contact_email" defaultValue={s.contact_email} />
        <Field label="Phone" name="phone" defaultValue={s.phone ?? ""} />
        <Field label="Address" name="address" defaultValue={s.address ?? ""} />
        <Field label="Currency" name="currency" defaultValue={s.currency} />
        <Field label="Shipping flat rate" name="shipping_flat_rate" defaultValue={String(s.shipping_flat_rate)} />
        <Field label="Free shipping threshold" name="free_shipping_threshold" defaultValue={String(s.free_shipping_threshold ?? "")} />
        <Field label="Instagram" name="instagram" defaultValue={s.socials.instagram ?? ""} />
        <Field label="Facebook" name="facebook" defaultValue={s.socials.facebook ?? ""} />
        <Field label="Twitter" name="twitter" defaultValue={s.socials.twitter ?? ""} />
        <Field label="Pinterest" name="pinterest" defaultValue={s.socials.pinterest ?? ""} />
        <div className="grid gap-2">
          <Label htmlFor="footer_text">Footer text</Label>
          <Textarea id="footer_text" name="footer_text" defaultValue={s.footer_text ?? ""} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="business_hours">Business hours</Label>
          <Textarea id="business_hours" name="business_hours" defaultValue={s.business_hours ?? ""} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="biography">Biography</Label>
          <Textarea id="biography" name="biography" rows={6} defaultValue={s.about.biography} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="philosophy">Philosophy</Label>
          <Textarea id="philosophy" name="philosophy" rows={5} defaultValue={s.about.philosophy} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="studio">Studio</Label>
          <Textarea id="studio" name="studio" rows={4} defaultValue={s.about.studio} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="exhibitions">Exhibitions</Label>
          <Textarea id="exhibitions" name="exhibitions" rows={4} defaultValue={s.about.exhibitions} />
        </div>
        <Field label="Portrait URL" name="portrait_url" defaultValue={s.about.portrait_url ?? ""} />
        <Button type="submit">Save settings</Button>
      </form>
    </div>
  );
}

function Field({ label, name, defaultValue }: { label: string; name: string; defaultValue: string }) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} name={name} defaultValue={defaultValue} />
    </div>
  );
}
