"use server";

import { saveSubscriber } from "@/lib/subscribers";

export interface SubscribeState {
  status: "idle" | "invalid" | "failed" | "subscribed";
  /** What was typed, so the form keeps it after an error. */
  firstName: string;
  email: string;
  errors: { firstName?: string; email?: string };
}

const MAX_NAME_LENGTH = 80;
const MAX_EMAIL_LENGTH = 254;
// Something before and after one @, with a dot in the domain and no spaces.
const EMAIL_FORMAT = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

function readText(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function subscribe(
  _previous: SubscribeState,
  formData: FormData,
): Promise<SubscribeState> {
  const firstName = readText(formData, "firstName");
  const email = readText(formData, "email");
  const errors: SubscribeState["errors"] = {};

  if (!firstName) errors.firstName = "Enter your first name.";
  else if (firstName.length > MAX_NAME_LENGTH)
    errors.firstName = `Use ${MAX_NAME_LENGTH} characters or fewer.`;

  if (!email) errors.email = "Enter your email address.";
  else if (email.length > MAX_EMAIL_LENGTH || !EMAIL_FORMAT.test(email))
    errors.email = "Enter an email address in the format name@example.com.";

  if (errors.firstName || errors.email) return { status: "invalid", firstName, email, errors };

  try {
    const saved = await saveSubscriber({ firstName, email });
    return { status: saved ? "subscribed" : "failed", firstName, email, errors };
  } catch {
    // Not logged with the details, which are personal.
    console.error("Could not save a newsletter sign-up.");
    return { status: "failed", firstName, email, errors };
  }
}
