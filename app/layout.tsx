import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
import { siteUrl } from "@/lib/content";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const socialTitle = "Dinan Dilmith | Full-stack Developer";
const description =
  "Freelance full-stack developer building websites, web apps and APIs. See live projects and services.";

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
    <html lang="en" className={`${poppins.variable} antialiased`}>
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
