import { Section, type SectionProps } from "@/components/ui/section";
import { ContactForm } from "./contact-form";

export function Contact({ isPage }: SectionProps) {
  return (
    <Section id="contact" isPage={isPage} first="Let's work" second="Together">
      <ContactForm />
    </Section>
  );
}
