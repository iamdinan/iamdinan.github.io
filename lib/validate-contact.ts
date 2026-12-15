export const limits = { name: 80, email: 254, message: 2000 };

export type ContactField = keyof typeof limits;
export type ContactErrors = Partial<Record<ContactField, string>>;

// In the order they appear in the form.
const fields = Object.keys(limits) as ContactField[];
const emailPattern = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/;

/** Returns an error message, or undefined when the value is valid. */
export function validateField(field: ContactField, rawValue: string) {
  const value = rawValue.trim();

  if (value.length > limits[field])
    return `Use ${limits[field]} characters or fewer.`;

  switch (field) {
    case "name":
      if (!value) return "Enter your name.";
      if (value.length < 2) return "Enter at least 2 characters.";
      break;
    case "email":
      if (!value) return "Enter your email address.";
      if (!emailPattern.test(value))
        return "Enter a valid email address, like name@example.com.";
      break;
    case "message":
      if (!value) return "Enter a message.";
      if (value.length < 10) return "Enter at least 10 characters.";
  }
}

/** Returns errors for the invalid fields only, in form order. */
export function validateContact(data: FormData) {
  const errors: ContactErrors = {};
  for (const field of fields) {
    const error = validateField(field, String(data.get(field) ?? ""));
    if (error) errors[field] = error;
  }
  return errors;
}
