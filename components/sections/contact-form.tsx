"use client";

import {
  useState,
  type ChangeEvent,
  type ReactNode,
  type SubmitEvent,
} from "react";
import { ExternalLink } from "@/components/ui/external-link";
import { profile } from "@/lib/content";
import {
  limits,
  validateContact,
  validateField,
  type ContactErrors,
  type ContactField,
} from "@/lib/validate-contact";

const controlStyles =
  "w-full rounded-lg border border-transparent bg-field/20 px-4 py-3 text-white placeholder:text-field aria-invalid:border-error";

export function ContactForm() {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [isValidated, setIsValidated] = useState(false);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const nextErrors = validateContact(new FormData(form));
    const [firstInvalid] = Object.keys(nextErrors);

    setErrors(nextErrors);
    // TODO: send the message once the mail service is set up.
    setIsValidated(!firstInvalid);
    if (firstInvalid)
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
  }

  // Once a field has an error, recheck it on every change.
  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const field = event.target.name as ContactField;
    setIsValidated(false);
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
    // "post" keeps details out of the URL if submitted before the script loads.
    <form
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
      <button
        type="submit"
        className="cursor-pointer rounded-lg bg-orange px-6 py-3.5 font-semibold text-ink transition-opacity hover:opacity-90 sm:col-span-2"
      >
        Submit
      </button>
      <p role="status" className="text-muted sm:col-span-2">
        {isValidated && (
          <>
            Your message wasn&apos;t sent: this form isn&apos;t connected yet.
            Please{" "}
            <ExternalLink
              href={profile.linkedin}
              className="text-orange underline underline-offset-4"
            >
              message me on LinkedIn
            </ExternalLink>{" "}
            instead.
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
