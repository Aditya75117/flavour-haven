import Image from "next/image";
import { REVIEWS, STATS } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <section className="testimonials section section--lazy" id="testimonials">
      <div className="section__inner">
        <header className="section-header" data-reveal>
          <span className="section-header__tagline">Testimonials</span>
          <h2 className="section-header__title">What Our Guests Say</h2>
          <p className="section-header__desc">
            Don&apos;t just take our word for it — hear from the guests who
            make Flavour Haven their dining destination.
          </p>
          <div className="section-header__divider" />
        </header>

        <div className="grid-1-2-3">
          {REVIEWS.map((review) => (
            <article className="testimonials__card card-hover" key={review.name}>
              <div className="testimonials__card-stars" aria-label={`${review.stars} out of 5 stars`}>
                {Array.from({ length: review.stars }).map((_, i) => (
                  <span key={i} aria-hidden="true">★</span>
                ))}
              </div>
              <p className="testimonials__card-text">{review.text}</p>
              <div className="testimonials__card-author">
                <div className="testimonials__card-avatar">
                  <Image
                    src={review.avatar}
                    alt=""
                    width={100}
                    height={100}
                    quality={80}
                  />
                </div>
                <div className="testimonials__card-info">
                  <h4>{review.name}</h4>
                  <span>{review.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="testimonials__stats">
          {STATS.map((stat) => (
            <div className="testimonials__stat" key={stat.label}>
              <span className="testimonials__stat-number">{stat.number}</span>
              <span className="testimonials__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
