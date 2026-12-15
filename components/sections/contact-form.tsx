"use client";

import {
  useState,
  type ChangeEvent,
  type ReactNode,
  type SubmitEvent,
} from "react";
import { ExternalLink } from "@/components/ui/external-link";
import { contactFormUrl, profile } from "@/lib/content";
import {
  limits,
  validateContact,
  validateField,
  type ContactErrors,
  type ContactField,
} from "@/lib/validate-contact";

const controlStyles =
  "w-full rounded-lg border border-transparent bg-field/20 px-4 py-3 text-white placeholder:text-field aria-invalid:border-error";

type Status = "idle" | "sending" | "sent" | "failed";

export function ContactForm() {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors = validateContact(data);
    const [firstInvalid] = Object.keys(nextErrors);

    setErrors(nextErrors);
    if (firstInvalid) {
      setStatus("idle");
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(contactFormUrl, {
        method: "POST",
        body: data,
        // Without this, Formspree redirects to its own thank-you page.
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`Formspree replied ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  // Once a field has an error, recheck it on every change.
  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const field = event.target.name as ContactField;
    setStatus((current) => (current === "sending" ? current : "idle"));
    if (errors[field])
      setErrors({ ...errors, [field]: validateField(field, event.target.value) });
  }

  function controlProps(field: ContactField) {
    return {
      id: `contact-${field}`,
      name: field,
      required: true,
      maxLength: limits[field],
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
      onChange: handleChange,
      className: controlStyles,
    };
  }

  return (
    // The action still sends the message if submitted before the script loads.
    <form
      action={contactFormUrl}
      method="post"
      noValidate
      onSubmit={handleSubmit}
      className="reveal grid w-full gap-x-5 gap-y-6 sm:grid-cols-2"
    >
      <Field field="name" label="Name" error={errors.name}>
        <input
          {...controlProps("name")}
          type="text"
          autoComplete="name"
          placeholder="Your name"
        />
      </Field>
      <Field field="email" label="Email" error={errors.email}>
        <input
          {...controlProps("email")}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
        />
      </Field>
      <Field
        field="message"
        label="Message"
        error={errors.message}
        className="sm:col-span-2"
      >
        <textarea
          {...controlProps("message")}
          rows={5}
          placeholder="What would you like to build?"
        />
      </Field>
      {/* Spam trap: people can't see it, and Formspree drops messages that fill it. */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
      />
      <button
        type="submit"
        aria-disabled={status === "sending"}
        className="cursor-pointer rounded-lg bg-orange px-6 py-3.5 font-semibold text-ink transition-opacity hover:opacity-90 aria-disabled:cursor-wait aria-disabled:opacity-60 sm:col-span-2"
      >
        {status === "sending" ? "Sending..." : "Submit"}
      </button>
      <p role="status" className="text-muted sm:col-span-2">
        {status === "sent" && "Thanks! Your message was sent."}
        {status === "failed" && (
          <>
            Your message couldn&apos;t be sent. Please try again, or{" "}
            <ExternalLink
              href={profile.linkedin}
              className="text-orange underline underline-offset-4"
            >
              message me on LinkedIn
            </ExternalLink>
            .
          </>
        )}
      </p>
    </form>
  );
}

type FieldProps = {
  field: ContactField;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
};

function Field({ field, label, error, className = "", children }: FieldProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={`contact-${field}`} className="text-sm text-muted">
        {label}
      </label>
      {children}
      {error && (
        <p id={`contact-${field}-error`} className="text-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}
