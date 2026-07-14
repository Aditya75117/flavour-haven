import Image from "next/image";
import { CHEFS } from "@/data/chefs";

export default function Chefs() {
  return (
    <section className="chefs section section--lazy" id="chefs">
      <div className="section__inner">
        <header className="section-header" data-reveal>
          <span className="section-header__tagline">Meet the Team</span>
          <h2 className="section-header__title">Masters of the Kitchen</h2>
          <p className="section-header__desc">
            Our chefs are the heartbeat of Flavour Haven — blending tradition
            with innovation to create dishes you&apos;ll remember forever.
          </p>
          <div className="section-header__divider" />
        </header>

        <div className="grid-1-2-3">
          {CHEFS.map((chef) => (
            <article className="chefs__card" key={chef.name}>
              <div className="chefs__card-img img-fill img-fill--rounded">
                <Image
                  src={chef.img}
                  alt={`${chef.name} — ${chef.role}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 992px) 50vw, 33vw"
                  quality={85}
                />
                <div className="chefs__card-socials">
                  <a
                    href={chef.instagram}
                    aria-label={`${chef.name} on Instagram`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                  </a>
                  <a
                    href={chef.twitter}
                    aria-label={`${chef.name} on Twitter`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    𝕏
                  </a>
                </div>
              </div>
              <h3 className="chefs__card-name">{chef.name}</h3>
              <span className="chefs__card-role">{chef.role}</span>
              <p className="chefs__card-desc">{chef.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
