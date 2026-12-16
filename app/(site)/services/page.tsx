import type { Metadata } from "next";
import { Services } from "@/components/sections/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Websites, web apps, redesigns, deployment and automation by Dinan Dilmith, a freelance full-stack developer.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return <Services isPage />;
}
