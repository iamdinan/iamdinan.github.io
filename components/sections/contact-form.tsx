"use client";

import {
  useState,
  type ChangeEvent,
  type ReactNode,
  type SubmitEvent,
} from "react";
import { contactFormUrl, profile } from "@/lib/content";
import {
  limits,
  validateContact,
  validateField,
  type ContactErrors,
  type ContactField,
} from "@/lib/validate-contact";

const controlStyles =
  "w-full rounded-lg border border-white/10 bg-surface px-4 py-3 text-white placeholder:text-faded aria-invalid:border-error";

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
      className="reveal grid content-start gap-5 sm:grid-cols-2"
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
          rows={6}
          placeholder="What would you like to talk about?"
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
      <div className="flex flex-col gap-x-5 gap-y-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          aria-disabled={status === "sending"}
          className="cursor-pointer rounded-lg bg-accent px-6 py-3 font-semibold text-ink transition-opacity hover:opacity-90 aria-disabled:cursor-wait aria-disabled:opacity-60"
        >
          {status === "sending" ? "Sending..." : "Send message"}
        </button>
        <p role="status" className="text-muted">
          {status === "sent" && (
            <span className="text-success">Thanks! Your message was sent.</span>
          )}
          {status === "failed" && (
            <>
              Your message couldn&apos;t be sent. Please try again, or{" "}
              <a
                href={`mailto:${profile.email}`}
                className="text-accent underline underline-offset-4"
              >
                email me
              </a>
              .
            </>
          )}
        </p>
      </div>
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
