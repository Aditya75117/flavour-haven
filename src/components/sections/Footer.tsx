import { FOOTER_LINKS } from "@/data/navigation";
import { FOOTER_HOURS, SITE } from "@/data/site";
import NewsletterForm from "@/components/forms/NewsletterForm";

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer__main">
        <div className="footer__brand">
          <span className="footer__logo">
            Flavour<span>Haven</span>
          </span>
          <p className="footer__brand-desc">
            A culinary destination where passion meets plate. Join us for an
            unforgettable journey through flavor, craft, and warmth.
          </p>
          <div className="footer__socials">
            <a
              href={SITE.social.facebook}
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              f
            </a>
            <a
              href={SITE.social.instagram}
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a
              href={SITE.social.twitter}
              aria-label="Twitter"
              target="_blank"
              rel="noopener noreferrer"
            >
              𝕏
            </a>
            <a
              href={SITE.social.youtube}
              aria-label="YouTube"
              target="_blank"
              rel="noopener noreferrer"
            >
              ▶
            </a>
          </div>
        </div>

        <div className="footer__col">
          <h3 className="footer__col-title">Quick Links</h3>
          <nav className="footer__links" aria-label="Footer">
            {FOOTER_LINKS.map((link) => (
              <a href={link.href} key={link.label}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer__col">
          <h3 className="footer__col-title">Opening Hours</h3>
          <div className="footer__hours">
            {FOOTER_HOURS.map((h) => (
              <div className="footer__hour-item" key={h.day}>
                <span>{h.day}</span>
                <span>{h.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="footer__col">
          <h3 className="footer__col-title">Newsletter</h3>
          <div className="footer__newsletter">
            <p>
              Subscribe for exclusive offers, new menu announcements, and
              insider events.
            </p>
            <NewsletterForm />
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="footer__bottom-inner">
          <p className="footer__copyright">
            &copy; {new Date().getFullYear()} Flavour Haven. All rights reserved.
          </p>
          <div className="footer__bottom-links">
            <a href={`mailto:${SITE.email}?subject=Privacy%20Policy`}>
              Privacy Policy
            </a>
            <a href={`mailto:${SITE.email}?subject=Terms%20of%20Service`}>
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
