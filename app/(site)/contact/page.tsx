import { ContactForm } from "@/components/contact/contact-form";
import { getSettings } from "@/lib/data/settings";

export const dynamic = "force-dynamic";
export const metadata = { title: "Contact" };

export default async function ContactPage() {
  const settings = await getSettings();
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2">
      <div>
        <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">Studio</p>
        <h1 className="mt-3 font-heading text-5xl">Write to us</h1>
        <p className="mt-4 max-w-md text-muted-foreground">
          For acquisitions, commissions, and studio visits. Enquiries about a specific painting can also be sent from the work itself.
        </p>
        <dl className="mt-10 space-y-4 text-sm">
          <div>
            <dt className="text-muted-foreground">Email</dt>
            <dd>
              <a href={`mailto:${settings.contact_email}`}>{settings.contact_email}</a>
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Phone</dt>
            <dd>{settings.phone}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Location</dt>
            <dd>{settings.address}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Hours</dt>
            <dd>{settings.business_hours}</dd>
          </div>
        </dl>
        <div className="mt-8 flex flex-wrap gap-4 text-sm">
          {settings.socials.instagram ? (
            <a href={settings.socials.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
          ) : null}
          {settings.socials.pinterest ? (
            <a href={settings.socials.pinterest} target="_blank" rel="noreferrer">
              Pinterest
            </a>
          ) : null}
          {settings.socials.facebook ? (
            <a href={settings.socials.facebook} target="_blank" rel="noreferrer">
              Facebook
            </a>
          ) : null}
        </div>
      </div>
      <ContactForm />
    </section>
  );
}
