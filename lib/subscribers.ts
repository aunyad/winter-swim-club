import { appendFile, mkdir } from "node:fs/promises";

export interface Subscriber {
  firstName: string;
  email: string;
}

/**
 * Where newsletter sign-ups go. Connect an email service here before launch.
 *
 * Until then, sign-ups made while developing are saved to a file that git
 * ignores. Anywhere else this returns false, so visitors are never told they
 * have subscribed when their details went nowhere.
 */
export async function saveSubscriber(subscriber: Subscriber): Promise<boolean> {
  if (process.env.NODE_ENV !== "development") return false;
  const entry = { ...subscriber, subscribedAt: new Date().toISOString() };
  await mkdir(".data", { recursive: true });
  await appendFile(".data/subscribers.jsonl", `${JSON.stringify(entry)}\n`);
  return true;
}
