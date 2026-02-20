import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { GTProvider } from "gt-next";
import { getGT } from "gt-next/server";
import Nav from "@/components/Nav";
import Disclaimer from "@/components/Disclaimer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const gt = await getGT();
  const title = gt("Ski Resort | General Translation");
  const description = gt(
    "Ski resort conditions dashboard with snow depth, lift status, trail maps, rentals, and lessons."
  );
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      locale,
      type: "website",
      siteName: "General Translation",
    },
    twitter: { card: "summary", title, description },
    alternates: {
      canonical: "https://ski-resort.generaltranslation.dev",
      languages: { en: "/en", es: "/es", fr: "/fr", ja: "/ja", zh: "/zh" },
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  return (
    <html lang={locale}>
      <body
        className={`${geistSans.variable} antialiased bg-neutral-950 text-neutral-200 min-h-screen font-sans`}
      >
        <GTProvider>
          <Nav />
          <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
            {children}
            <Disclaimer />
          </main>
        </GTProvider>
      </body>
    </html>
  );
}
