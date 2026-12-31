import { Mail } from "lucide-react";
import { siDiscord, siGithub } from "simple-icons";
import { BrandIcon } from "@/components/ui/brand-icon";
import { ExternalLink } from "@/components/ui/external-link";
import { Panel } from "@/components/ui/panel";
import { profile } from "@/lib/content";
import { ContactForm } from "./contact-form";

// simple-icons no longer ships the LinkedIn logo.
const linkedinPath =
  "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.55h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.76V21h-4v-5.2c0-1.24-.02-2.84-1.8-2.84-1.8 0-2.1 1.35-2.1 2.75V21h-4.5V9.75Z";

const socials = [
  { name: "LinkedIn", url: profile.linkedin, path: linkedinPath },
  { name: "GitHub", url: profile.github, path: siGithub.path },
  { name: "Discord", url: profile.discord, path: siDiscord.path },
];

const linkStyles = "block p-2.5 text-muted transition-colors hover:text-accent";

const iconStyles = "size-6";

export function Contact() {
  return (
    <Panel id="contact" title="Contact">
      <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div className="flex flex-col gap-10">
          <p className="reveal body-text boxed">
            I&apos;m open to trainee and associate roles, freelance projects, and
            non-technical IT roles as well. You can find me on any of the platforms
            below, though email is the best way to get in touch.
          </p>
          {/* Moved left by the links' padding, so the first icon lines up with the text. */}
          <ul className="reveal -ml-2.5 flex gap-3 sm:gap-6">
            <li>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                title="Email"
                className={linkStyles}
              >
                <Mail aria-hidden className={iconStyles} />
              </a>
            </li>
            {socials.map(({ name, url, path }) => (
              <li key={name} title={name}>
                <ExternalLink href={url} className={linkStyles}>
                  <BrandIcon path={path} className={iconStyles} />
                  <span className="sr-only">{name}</span>
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </div>
    </Panel>
  );
}
