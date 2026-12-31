import type { Metadata, Viewport } from "next";
import { Google_Sans } from "next/font/google";
import Script from "next/script";
import { siteUrl } from "@/lib/content";
import "./globals.css";

// A variable font, so one file covers every weight.
const googleSans = Google_Sans({
  variable: "--font-google-sans",
  subsets: ["latin"],
  // Next.js has no size data for this font, so it can't make a matching fallback.
  adjustFontFallback: false,
  fallback: ["sans-serif"], // Only shows while the font loads.
});

const socialTitle = "Dinan Dilmith | Full-stack Developer";
const description =
  "Freelance full-stack developer building websites, web apps and APIs. See live projects, experience and certifications.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Dinan Dilmith", template: "%s | Dinan" },
  description,
  openGraph: { title: socialTitle, description, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#151312" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // Tells Next.js that `globals.css` turns on smooth scrolling.
      data-scroll-behavior="smooth"
      className={`${googleSans.variable} antialiased`}
    >
      <body className="bg-ink font-sans text-white">
        {children}
        {/* Cloudflare Web Analytics, on the live site only. The token is public. */}
        {process.env.NODE_ENV === "production" && (
          <Script
            type="module"
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon='{"token": "963d4401bc504c739e5edef8e4abf4ed"}'
          />
        )}
      </body>
    </html>
  );
}
