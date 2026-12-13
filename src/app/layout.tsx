import type { Metadata } from "next";
import localFont from "next/font/local";
import { SmoothScroll } from "@/components/SmoothScroll/SmoothScroll";
import { footerContent } from "@/sections/footer/content";
import { Footer } from "@/sections/footer/Footer";
import { navigationContent } from "@/sections/navigation/content";
import { Navigation } from "@/sections/navigation/Navigation";
import "./globals.css";

/*
 * Fonts (src/fonts/, each folder with its license):
 * Inter: body text. Inter Display: headings. Trispace: tags. Hooskai Chamfered Square: the "Atmos" wordmark.
 */
const inter = localFont({
  src: [
    { path: "../fonts/inter/Inter-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/inter/Inter-Medium.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-inter",
});
const interDisplay = localFont({
  src: [
    { path: "../fonts/inter-display/InterDisplay-Light.woff2", weight: "300", style: "normal" },
    { path: "../fonts/inter-display/InterDisplay-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/inter-display/InterDisplay-Medium.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-inter-display",
});
const trispace = localFont({
  src: [{ path: "../fonts/trispace/Trispace-Regular.woff2", weight: "400", style: "normal" }],
  variable: "--font-trispace",
});
const hooskai = localFont({
  src: [{ path: "../fonts/hooskai/HooskaiChamferedSquare-Regular.woff2", weight: "400", style: "normal" }],
  variable: "--font-hooskai",
});

/*
 * Site title and description (tab, search engines, link previews). The tab icons are in public/brand/,
 * the link preview picture is src/app/opengraph-image.jpg.
 * Site address for link previews: on Vercel it is found automatically; on any other host
 * set the environment variable NEXT_PUBLIC_SITE_URL to your address (e.g. https://example.com).
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
const siteTitle = "Atmos — Climate Data Platform";
const siteDescription = "Atmos is a real-time climate and energy data platform. Early access available via waitlist.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  openGraph: { title: siteTitle, description: siteDescription, type: "website" },
  // Browser-tab icon: dark mark on light browser themes, light mark on dark ones.
  icons: {
    icon: [
      { url: "/brand/icon-light.png", media: "(prefers-color-scheme: light)" },
      { url: "/brand/icon-dark.svg", media: "(prefers-color-scheme: dark)" },
    ],
  },
  twitter: { card: "summary_large_image", title: siteTitle, description: siteDescription },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interDisplay.variable} ${trispace.variable} ${hooskai.variable}`}
    >
      <body>
        <SmoothScroll />
        <Navigation content={navigationContent} />
        {children}
        <Footer content={footerContent} />
      </body>
    </html>
  );
}
