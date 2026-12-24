import type { Metadata, Viewport } from "next";
import { Newsreader, Schibsted_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import ThemeProvider from "@/components/ThemeProvider";
import SiteShell from "@/components/SiteShell";
import { jsonLd, site } from "@/lib/site";
import "./globals.css";

const sans = Schibsted_Grotesk({ variable: "--ff-sans", subsets: ["latin"] });
// Only used for long-form reading (articles, case studies), so it isn't preloaded.
const serif = Newsreader({ variable: "--ff-serif", subsets: ["latin"], preload: false });

const title = `${site.name}, ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    title,
    description: site.description,
    siteName: site.name,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: title }],
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0e4a43" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLd({
            "@type": "Person",
            name: site.name,
            jobTitle: site.role,
            url: site.url,
            sameAs: [site.github, site.linkedin],
            alumniOf: "Institut Teknologi Bandung",
            address: { "@type": "PostalAddress", addressLocality: "Bandung", addressCountry: "ID" },
          })}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <SiteShell>{children}</SiteShell>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
