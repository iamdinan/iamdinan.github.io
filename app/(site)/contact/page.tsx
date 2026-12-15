import type { Metadata } from "next";
import { Contact } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell Dinan Dilmith about the website or web app you have in mind.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <Contact isPage />;
}
