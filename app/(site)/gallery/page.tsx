import { GalleryView } from "@/components/gallery/gallery-view";

export const dynamic = "force-dynamic";

export const metadata = { title: "Gallery" };

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  return <GalleryView searchParams={params} basePath="/gallery" />;
}
