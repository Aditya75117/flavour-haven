"use client";

import { useEffect, useId, useState } from "react";
import { NAV_LINKS, SECTION_IDS } from "@/data/navigation";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#hero");
  const drawerId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-35% 0px -50% 0px",
        threshold: [0, 0.25, 0.5, 0.75],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  const linkClass = (href: string, base: string) =>
    `${base}${activeHref === href ? ` ${base}--active` : ""}`;

  return (
    <nav
      className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}
      aria-label="Primary"
    >
      <div className="navbar__inner">
        <a href="#hero" className="navbar__logo">
          Flavour<span>Haven</span>
        </a>

        <ul className="navbar__links">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={linkClass(link.href, "navbar__link")}
                aria-current={activeHref === link.href ? "true" : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#reservation" className="navbar__cta">
          Book a Table
        </a>

        <button
          type="button"
          className="navbar__hamburger"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          aria-expanded={mobileOpen}
          aria-controls={drawerId}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        className={`navbar__overlay ${mobileOpen ? "navbar__overlay--visible" : ""}`}
        onClick={closeMobile}
        aria-hidden="true"
      />

      <aside
        id={drawerId}
        className={`navbar__mobile ${mobileOpen ? "navbar__mobile--open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        inert={mobileOpen ? undefined : true}
      >
        <button
          type="button"
          className="navbar__mobile-close"
          onClick={closeMobile}
          aria-label="Close menu"
        >
          ✕
        </button>
        <ul className="navbar__mobile-links">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={linkClass(link.href, "navbar__mobile-link")}
                onClick={closeMobile}
                aria-current={activeHref === link.href ? "true" : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#reservation"
          className="navbar__mobile-cta"
          onClick={closeMobile}
        >
          Book a Table
        </a>
      </aside>
    </nav>
  );
}
