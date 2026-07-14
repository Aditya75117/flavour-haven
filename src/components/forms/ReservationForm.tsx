"use client";

import { useActionState, useEffect, useId, useRef, useState } from "react";
import {
  submitReservation,
  type ReservationState,
} from "@/app/actions/reservation";

const initialState: ReservationState = {
  status: "idle",
  message: "",
};

export default function ReservationForm() {
  const [state, formAction, isPending] = useActionState(
    submitReservation,
    initialState,
  );
  const [showThanks, setShowThanks] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    if (!isPending && state.status === "success") {
      lastFocusRef.current = document.activeElement as HTMLElement;
      setShowThanks(true);
      formRef.current?.reset();
    }
  }, [isPending, state.status]);

  useEffect(() => {
    if (!showThanks) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowThanks(false);
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lastFocusRef.current?.focus();
    };
  }, [showThanks]);

  return (
    <>
      <form ref={formRef} action={formAction} noValidate>
        {state.status === "error" && state.message && (
          <p className="reservation__form-alert" role="alert">
            {state.message}
          </p>
        )}

        <div className="reservation__form-grid">
          <div className="reservation__form-group">
            <label htmlFor="res-name">Full Name</label>
            <div className="reservation__input-wrap">
              <svg className="reservation__input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <input
                type="text"
                id="res-name"
                name="name"
                placeholder="John Doe"
                autoComplete="name"
                required
                aria-invalid={Boolean(state.fieldErrors?.name)}
                aria-describedby={state.fieldErrors?.name ? "res-name-error" : undefined}
              />
            </div>
            {state.fieldErrors?.name && (
              <span id="res-name-error" className="reservation__field-error">
                {state.fieldErrors.name}
              </span>
            )}
          </div>
          <div className="reservation__form-group">
            <label htmlFor="res-phone">Phone</label>
            <div className="reservation__input-wrap">
              <svg className="reservation__input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <input
                type="tel"
                id="res-phone"
                name="phone"
                placeholder="+1 (555) 000-0000"
                autoComplete="tel"
                required
                aria-invalid={Boolean(state.fieldErrors?.phone)}
                aria-describedby={state.fieldErrors?.phone ? "res-phone-error" : undefined}
              />
            </div>
            {state.fieldErrors?.phone && (
              <span id="res-phone-error" className="reservation__field-error">
                {state.fieldErrors.phone}
              </span>
            )}
          </div>
          <div className="reservation__form-group">
            <label htmlFor="res-date">Date</label>
            <div className="reservation__input-wrap">
              <svg className="reservation__input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              <input
                type="date"
                id="res-date"
                name="date"
                required
                aria-invalid={Boolean(state.fieldErrors?.date)}
                aria-describedby={state.fieldErrors?.date ? "res-date-error" : undefined}
              />
            </div>
            {state.fieldErrors?.date && (
              <span id="res-date-error" className="reservation__field-error">
                {state.fieldErrors.date}
              </span>
            )}
          </div>
          <div className="reservation__form-group">
            <label htmlFor="res-time">Time</label>
            <div className="reservation__input-wrap">
              <svg className="reservation__input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <select
                id="res-time"
                name="time"
                defaultValue=""
                required
                aria-invalid={Boolean(state.fieldErrors?.time)}
                aria-describedby={state.fieldErrors?.time ? "res-time-error" : undefined}
              >
                <option value="" disabled>Select time</option>
                <option value="17:00">5:00 PM</option>
                <option value="17:30">5:30 PM</option>
                <option value="18:00">6:00 PM</option>
                <option value="18:30">6:30 PM</option>
                <option value="19:00">7:00 PM</option>
                <option value="19:30">7:30 PM</option>
                <option value="20:00">8:00 PM</option>
                <option value="20:30">8:30 PM</option>
                <option value="21:00">9:00 PM</option>
                <option value="21:30">9:30 PM</option>
              </select>
              <svg className="reservation__select-arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
            </div>
            {state.fieldErrors?.time && (
              <span id="res-time-error" className="reservation__field-error">
                {state.fieldErrors.time}
              </span>
            )}
          </div>
          <div className="reservation__form-group">
            <label htmlFor="res-guests">Guests</label>
            <div className="reservation__input-wrap">
              <svg className="reservation__input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              <select id="res-guests" name="guests" defaultValue="2" required>
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5 Guests</option>
                <option value="6">6 Guests</option>
                <option value="7">7 Guests</option>
              </select>
              <svg className="reservation__select-arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
            </div>
          </div>
          <div className="reservation__form-group">
            <label htmlFor="res-occasion">Occasion</label>
            <div className="reservation__input-wrap">
              <svg className="reservation__input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
              <select
                id="res-occasion"
                name="occasion"
                defaultValue=""
                required
                aria-invalid={Boolean(state.fieldErrors?.occasion)}
                aria-describedby={state.fieldErrors?.occasion ? "res-occasion-error" : undefined}
              >
                <option value="" disabled>Select occasion</option>
                <option value="birthday">Birthday</option>
                <option value="anniversary">Anniversary</option>
                <option value="date">Date Night</option>
                <option value="business">Business Dinner</option>
                <option value="other">Other</option>
              </select>
              <svg className="reservation__select-arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
            </div>
            {state.fieldErrors?.occasion && (
              <span id="res-occasion-error" className="reservation__field-error">
                {state.fieldErrors.occasion}
              </span>
            )}
          </div>
          <div className="reservation__form-group reservation__form-group--full">
            <label htmlFor="res-notes">Special Requests</label>
            <textarea
              id="res-notes"
              name="notes"
              placeholder="Dietary requirements, seating preferences, allergies..."
              rows={3}
            />
          </div>
        </div>

        <button
          type="submit"
          className="reservation__form-submit"
          disabled={isPending}
        >
          <span>{isPending ? "Sending…" : "Reserve Now"}</span>
          {!isPending && (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          )}
        </button>

        <p className="reservation__form-footer">
          No credit card required &bull; Free cancellation
        </p>
      </form>

      {showThanks && (
        <div
          className="reservation-thanks"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={descId}
          onClick={() => setShowThanks(false)}
        >
          <div
            className="reservation-thanks__panel"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeBtnRef}
              type="button"
              className="reservation-thanks__close"
              onClick={() => setShowThanks(false)}
              aria-label="Close thank you message"
            >
              ✕
            </button>

            <div className="reservation-thanks__icon" aria-hidden="true">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>

            <h3 id={titleId} className="reservation-thanks__title">
              Thank You!
            </h3>
            <p id={descId} className="reservation-thanks__message">
              {state.message}
            </p>

            <button
              type="button"
              className="reservation-thanks__btn"
              onClick={() => setShowThanks(false)}
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  );
}
