import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-heading text-5xl">This work is not on the wall</h1>
      <p className="mt-4 text-muted-foreground">The page may have been moved, or the painting is no longer published.</p>
      <Link href="/gallery" className="mt-6 inline-block underline-offset-4 hover:underline">
        Return to the gallery
      </Link>
    </div>
  );
}
