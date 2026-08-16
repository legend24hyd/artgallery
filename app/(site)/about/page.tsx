import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getSettings } from "@/lib/data/settings";

export const dynamic = "force-dynamic";
export const metadata = { title: "About" };

export default async function AboutPage() {
  const settings = await getSettings();
  const about = settings.about;

  return (
    <article className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">The artist</p>
      <h1 className="mt-3 font-heading text-5xl">{settings.artist_name}</h1>
      <div className="mt-12 grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:items-start">
        {about.portrait_url ? (
          <Image
            src={about.portrait_url}
            alt={`${settings.artist_name} in the studio`}
            width={800}
            height={1100}
            className="w-full object-cover"
          />
        ) : null}
        <div className="space-y-10 text-base leading-8 text-muted-foreground">
          <section>
            <h2 className="font-heading text-3xl text-foreground">Biography</h2>
            <p className="mt-4">{about.biography}</p>
          </section>
          <section>
            <h2 className="font-heading text-3xl text-foreground">Philosophy</h2>
            <p className="mt-4">{about.philosophy}</p>
          </section>
        </div>
      </div>
      <div className="mt-16 grid gap-10 md:grid-cols-2">
        <section>
          <h2 className="font-heading text-3xl">Studio</h2>
          <p className="mt-4 leading-8 text-muted-foreground">{about.studio}</p>
          <p className="mt-3 text-sm">{settings.address}</p>
        </section>
        <section>
          <h2 className="font-heading text-3xl">Exhibitions</h2>
          <p className="mt-4 leading-8 text-muted-foreground">{about.exhibitions}</p>
        </section>
      </div>
      <Button className="mt-12" nativeButton={false} render={<Link href="/gallery" />}>
        Explore paintings
      </Button>
    </article>
  );
}
