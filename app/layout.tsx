import { AppProviders } from "@/components/providers";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import type { Metadata } from "next";
import { getSettings } from "@/lib/data/settings";
import { siteUrl } from "@/lib/utils/format";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const url = siteUrl();
  return {
    metadataBase: new URL(url),
    title: {
      default: `${settings.gallery_name} — Original paintings`,
      template: `%s · ${settings.gallery_name}`,
    },
    description: settings.footer_text ?? "Original paintings offered with care.",
    openGraph: {
      title: settings.gallery_name,
      description: settings.footer_text ?? "",
      url,
      siteName: settings.gallery_name,
      type: "website",
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${cormorant.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
