import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const headerList = await headers();
  const host = headerList.get("host") ?? "cn-notes.dev";
  const protocol = headerList.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const base = new URL(`${protocol}://${host}`);
  const description = "A personal collection of structured Computer Networks notes following the university syllabus, with diagrams and references for deeper study.";
  return {
    metadataBase: base,
    title: { default: "Computer Networks Notes", template: "%s" },
    description,
    keywords: ["computer networks notes", "OSI model", "TCP IP", "networking syllabus", "CN interview questions"],
    authors: [{ name: "Computer Networks Notes" }],
    creator: "Computer Networks Notes",
    applicationName: "CN Notes",
    category: "education",
    icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
    openGraph: {
      title: "Computer Networks Notes",
      description,
      type: "website",
      siteName: "Computer Networks Notes",
      url: base,
      images: [{ url: new URL("/og-personal.png", base).toString(), width: 1731, height: 909, alt: "Computer Networks Notes" }],
    },
    twitter: { card: "summary_large_image", title: "Computer Networks Notes", description, images: [new URL("/og-personal.png", base).toString()] },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f4ee" },
    { media: "(prefers-color-scheme: dark)", color: "#18211f" },
  ],
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Computer Networks Notes",
  description: "A personal collection of structured Computer Networks notes.",
  inLanguage: "en",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  );
}
