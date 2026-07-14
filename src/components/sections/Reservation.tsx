import { SITE } from "@/data/site";
import ReservationForm from "@/components/forms/ReservationForm";

export default function Reservation() {
  return (
    <section className="reservation section section--lazy" id="reservation">
      <div className="reservation__inner">
        <div className="reservation__content" data-reveal>
          <span className="content-tagline reservation__tagline">
            Reserve a Table
          </span>
          <h2 className="content-title reservation__title">
            Your Perfect Evening Awaits
          </h2>
          <p className="content-desc reservation__desc">
            Whether it&apos;s a romantic dinner, a family celebration, or a
            business gathering — we&apos;ll make it memorable.
          </p>

          <div className="reservation__info">
            <div className="reservation__info-item">
              <div className="reservation__info-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <div className="reservation__info-text">
                <h4>Location</h4>
                <span>{SITE.address}</span>
              </div>
            </div>
            <div className="reservation__info-item">
              <div className="reservation__info-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </div>
              <div className="reservation__info-text">
                <h4>Phone</h4>
                <a href={SITE.phoneHref}>{SITE.phone}</a>
              </div>
            </div>
            <div className="reservation__info-item">
              <div className="reservation__info-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              </div>
              <div className="reservation__info-text">
                <h4>Hours</h4>
                <span>{SITE.hours.weekday}</span>
                <span>{SITE.hours.weekend}</span>
              </div>
            </div>
            <div className="reservation__info-item">
              <div className="reservation__info-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              </div>
              <div className="reservation__info-text">
                <h4>Email</h4>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </div>
            </div>
          </div>

          <div className="reservation__divider" />

          <p className="reservation__note">
            For parties of 8 or more, please call us directly.
          </p>
        </div>

        <div className="reservation__form-wrapper">
          <div className="reservation__form">
            <div className="reservation__form-accent" />

            <div className="reservation__form-header">
              <span className="reservation__form-icon" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              </span>
              <h3 className="reservation__form-title">Book Your Table</h3>
              <p className="reservation__form-subtitle">
                Fill in the details and we&apos;ll confirm within 2 hours
              </p>
            </div>

            <ReservationForm />
          </div>
        </div>
      </div>
    </section>
  );
}
