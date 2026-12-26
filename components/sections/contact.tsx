import { ChevronDown } from "lucide-react";
import { CopyButton } from "@/components/ui/copy-button";
import { LinkArrow } from "@/components/ui/link-arrow";
import { Section, type SectionProps } from "@/components/ui/section";
import { profile } from "@/lib/content";
import { ContactForm } from "./contact-form";

/** Email comes first; the form is a backup that opens on request. */
export function Contact({ isPage }: SectionProps) {
  return (
    <Section id="contact" isPage={isPage} first="Let's work" second="Together">
      {/* Fades as one block, as the closed form link is too short to do it alone. */}
      <div className="reveal flex flex-col gap-6">
        <p className="text-muted sm:text-lg lg:max-w-[480px]">
          Email is the best way to reach me. Tell me a little about your project
          and I&apos;ll reply personally.
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          {/* Scales with the screen, so the address stays on one line on phones. */}
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-1 text-[clamp(1rem,5.5vw,2rem)] font-semibold transition-colors hover:text-orange"
          >
            {profile.email}
            <LinkArrow className="size-[1em]" />
          </a>
          <CopyButton value={profile.email} subject="email address" />
        </div>

        <details className="expand group/form border-t border-white/10 pt-6">
          <summary className="group/link inline-flex cursor-pointer list-none items-center gap-2 text-muted [&::-webkit-details-marker]:hidden">
            <span>
              Prefer a form?{" "}
              <span className="text-white underline underline-offset-4 transition-colors group-hover/link:text-orange">
                Write to me here
              </span>
            </span>
            <ChevronDown
              aria-hidden
              className="size-5 text-orange transition-transform duration-300 group-open/form:rotate-180"
            />
          </summary>
          <div className="mt-6">
            <ContactForm />
          </div>
        </details>
      </div>
    </Section>
  );
}
