import Image from "next/image";
import { SPECIALS } from "@/data/specials";

export default function Specials() {
  return (
    <section className="specials section section--lazy" id="specials">
      <div className="section__inner">
        <header className="section-header" data-reveal>
          <span className="section-header__tagline">Today&apos;s Specials</span>
          <h2 className="section-header__title">Crafted with Passion</h2>
          <p className="section-header__desc">
            Our chefs create seasonal masterpieces using only the freshest
            ingredients, designed to delight every palate.
          </p>
          <div className="section-header__divider" />
        </header>

        <div className="grid-1-2-3">
          {SPECIALS.map((item) => (
            <article
              key={item.title}
              className={`specials__card card-hover ${item.featured ? "specials__card--featured" : ""}`}
            >
              {item.badge && (
                <span className="specials__card-badge">{item.badge}</span>
              )}
              <div className="specials__card-img img-fill">
                <Image
                  src={item.img}
                  alt={item.alt}
                  fill
                  sizes={item.featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, (max-width: 992px) 50vw, 33vw"}
                  quality={85}
                />
              </div>
              <div className="specials__card-body">
                <span className="specials__card-category">{item.category}</span>
                <h3 className="specials__card-title">{item.title}</h3>
                <p className="specials__card-desc">{item.desc}</p>
                <div className="specials__card-footer">
                  <span className="specials__card-price">{item.price}</span>
                  <a href="#reservation" className="specials__card-btn">
                    Reserve
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
