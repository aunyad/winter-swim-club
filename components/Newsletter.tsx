"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { subscribe, type SubscribeState } from "@/app/actions";

const INITIAL_STATE: SubscribeState = { status: "idle", firstName: "", email: "", errors: {} };

export default function Newsletter() {
  const [state, formAction, pending] = useActionState(subscribe, INITIAL_STATE);
  const { errors } = state;
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLParagraphElement>(null);

  // Take people to the first field to fix, or to the confirmation that replaces the form.
  useEffect(() => {
    if (state.status === "invalid")
      formRef.current?.querySelector<HTMLElement>("[aria-invalid]")?.focus();
    if (state.status === "subscribed") successRef.current?.focus();
  }, [state]);

  return (
    <section id="newsletter" className="newsletter" aria-labelledby="newsletter-title">
      <div className="container newsletter__inner">
        <div className="newsletter__intro">
          <h2 id="newsletter-title" className="section__title">
            Get our newsletter
          </h2>
          <p>Winter swimming news, venues to try and cold-water tips, sent to your inbox.</p>
        </div>

        {state.status === "subscribed" ? (
          <p ref={successRef} className="newsletter__success" tabIndex={-1}>
            Thanks, {state.firstName}. We&apos;ve added {state.email} to our newsletter list.
          </p>
        ) : (
          <form ref={formRef} action={formAction} className="newsletter__form" noValidate>
            <div className="newsletter__fields">
              <div className="field">
                <label className="field__label" htmlFor="newsletter-name">
                  First name
                </label>
                <input
                  id="newsletter-name"
                  name="firstName"
                  className="input"
                  type="text"
                  autoComplete="given-name"
                  required
                  defaultValue={state.firstName}
                  aria-invalid={errors.firstName ? true : undefined}
                  aria-describedby={errors.firstName ? "newsletter-name-error" : undefined}
                />
                {errors.firstName && (
                  <p id="newsletter-name-error" className="field__error">
                    {errors.firstName}
                  </p>
                )}
              </div>
              <div className="field">
                <label className="field__label" htmlFor="newsletter-email">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  name="email"
                  className="input"
                  type="email"
                  autoComplete="email"
                  required
                  defaultValue={state.email}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? "newsletter-email-error" : undefined}
                />
                {errors.email && (
                  <p id="newsletter-email-error" className="field__error">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>
            <div className="newsletter__submit">
              <button type="submit" className="button button--primary" disabled={pending}>
                {pending ? "Subscribing…" : "Subscribe"}
              </button>
              <p className="field__hint">
                Both fields are required. We&apos;ll only use your details to send the newsletter,
                as our <Link href="/privacy#newsletter-details">Privacy Policy</Link> explains.
              </p>
            </div>
            <p className="finder__error newsletter__error" role="alert">
              {state.status === "failed" &&
                "Sorry, we can't take newsletter sign-ups at the moment. Your details haven't been saved."}
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
