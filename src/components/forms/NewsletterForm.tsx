"use client";

import { useActionState } from "react";
import {
  subscribeNewsletter,
  type NewsletterState,
} from "@/app/actions/newsletter";

const initialState: NewsletterState = {
  status: "idle",
  message: "",
};

export default function NewsletterForm() {
  const [state, formAction, isPending] = useActionState(
    subscribeNewsletter,
    initialState,
  );

  if (state.status === "success") {
    return (
      <p className="footer__newsletter-success" role="status">
        {state.message}
      </p>
    );
  }

  return (
    <form className="footer__newsletter-form" action={formAction} noValidate>
      <label htmlFor="newsletter-email" className="sr-only">
        Email for newsletter
      </label>
      <input
        id="newsletter-email"
        type="email"
        name="email"
        placeholder="Your email"
        autoComplete="email"
        required
        aria-invalid={state.status === "error"}
        aria-describedby={
          state.status === "error" ? "newsletter-error" : undefined
        }
      />
      <button type="submit" disabled={isPending}>
        {isPending ? "…" : "Subscribe"}
      </button>
      {state.status === "error" && (
        <span id="newsletter-error" className="footer__newsletter-error" role="alert">
          {state.message}
        </span>
      )}
    </form>
  );
}
