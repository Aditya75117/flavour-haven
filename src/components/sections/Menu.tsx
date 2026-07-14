"use client";

import { useState } from "react";
import Image from "next/image";
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategory } from "@/data/menu";

export default function Menu() {
  const [activeTab, setActiveTab] = useState<MenuCategory>("All");

  const filtered =
    activeTab === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeTab);

  return (
    <section className="menu section section--lazy" id="menu">
      <div className="menu__inner">
        <header className="section-header section-header--light" data-reveal>
          <span className="section-header__tagline">Our Menu</span>
          <h2 className="section-header__title">A Feast for the Senses</h2>
          <p className="section-header__desc">
            Each dish on our menu is a carefully crafted balance of flavor,
            texture, and artistry — from appetizers to desserts.
          </p>
          <div className="section-header__divider" />
        </header>

        <div className="menu__tabs" role="tablist" aria-label="Menu categories">
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeTab === cat}
              className={`menu__tab ${activeTab === cat ? "menu__tab--active" : ""}`}
              onClick={() => setActiveTab(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="menu__grid">
          {filtered.map((item) => (
            <div className="menu__item" key={item.name}>
              <div className="menu__item-img">
                <Image
                  src={item.img}
                  alt={item.name}
                  width={160}
                  height={160}
                  quality={80}
                />
              </div>
              <div className="menu__item-content">
                <div className="menu__item-header">
                  <h3 className="menu__item-name">{item.name}</h3>
                  <span className="menu__item-dots" />
                  <span className="menu__item-price">{item.price}</span>
                </div>
                <p className="menu__item-desc">{item.desc}</p>
                {item.tags.length > 0 && (
                  <div className="menu__item-tags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="menu__item-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="section-cta">
          <a href="#reservation" className="btn-outline--light">
            Reserve a Table
          </a>
        </div>
      </div>
    </section>
  );
}
