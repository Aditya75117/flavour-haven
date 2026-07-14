"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { GALLERY_ITEMS } from "@/data/gallery";
import { SITE } from "@/data/site";

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();

  const close = useCallback(() => setActiveIndex(null), []);

  const open = (index: number) => {
    lastFocusRef.current = document.activeElement as HTMLElement;
    setActiveIndex(index);
  };

  const showPrev = useCallback(() => {
    setActiveIndex((i) =>
      i === null ? i : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((i) =>
      i === null ? i : (i + 1) % GALLERY_ITEMS.length,
    );
  }, []);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lastFocusRef.current?.focus();
    };
  }, [activeIndex, close, showPrev, showNext]);

  const active = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  const lightbox =
    mounted && active && activeIndex !== null
      ? createPortal(
          <div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onClick={close}
          >
            <div
              className="lightbox__panel"
              onClick={(e) => e.stopPropagation()}
            >
              <p id={titleId} className="sr-only">
                {active.alt}
              </p>
              <div className="lightbox__frame">
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="lightbox__close"
                  onClick={close}
                  aria-label="Close gallery"
                >
                  ✕
                </button>
                <button
                  type="button"
                  className="lightbox__nav lightbox__nav--prev"
                  onClick={showPrev}
                  aria-label="Previous image"
                >
                  ‹
                </button>
                <div className="lightbox__image">
                  <Image
                    src={active.img}
                    alt={active.alt}
                    fill
                    sizes="(max-width: 960px) 92vw, 960px"
                    quality={90}
                    priority
                  />
                </div>
                <button
                  type="button"
                  className="lightbox__nav lightbox__nav--next"
                  onClick={showNext}
                  aria-label="Next image"
                >
                  ›
                </button>
              </div>
              <p className="lightbox__caption">
                {active.alt}
                <span>
                  {activeIndex + 1} / {GALLERY_ITEMS.length}
                </span>
              </p>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <section className="gallery section section--lazy" id="gallery">
      <div className="section__inner">
        <header className="section-header section-header--light" data-reveal>
          <span className="section-header__tagline">Our Gallery</span>
          <h2 className="section-header__title">A Visual Feast</h2>
          <p className="section-header__desc">
            Peek into the world of Flavour Haven — our dishes, our space,
            and the moments that make dining unforgettable.
          </p>
          <div className="section-header__divider" />
        </header>

        <div className="gallery__grid">
          {GALLERY_ITEMS.map((item, i) => (
            <button
              type="button"
              className="gallery__item img-fill img-fill--rounded"
              key={item.img}
              onClick={() => open(i)}
              aria-label={`View ${item.alt}`}
            >
              <Image
                src={item.img}
                alt={item.alt}
                fill
                sizes={i === 0 ? "(max-width: 768px) 50vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
                quality={85}
              />
              <div className="gallery__item-overlay" aria-hidden="true">
                <div className="gallery__item-overlay-icon">+</div>
                <span>View</span>
              </div>
            </button>
          ))}
        </div>

        <div className="section-cta">
          <a
            href={SITE.social.instagram}
            className="btn-outline--light"
            target="_blank"
            rel="noopener noreferrer"
          >
            Follow Us @FlavourHaven
          </a>
        </div>
      </div>

      {lightbox}
    </section>
  );
}
