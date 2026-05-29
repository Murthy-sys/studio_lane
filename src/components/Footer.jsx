import { ArrowUpRight } from "lucide-react";
import { SITE, waLink } from "../config";

export default function Footer() {
  return (
    <footer className="footer theme-dark">
      <div className="container">
        <div className="footer__cta glass">
          <h2>
            Ready to build something <span className="gradient-text">remarkable?</span>
          </h2>
          <div className="footer__cta-actions">
            <a href="#contact" className="btn btn-primary">
              Start your project <ArrowUpRight size={18} />
            </a>
            <a href={waLink()} target="_blank" rel="noreferrer" className="btn btn-ghost">
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="footer__grid">
          <div className="footer__brand">
            <a href="#top" className="nav__logo">
              <span className="nav__mark" />
              <span>{SITE.brand}</span>
            </a>
            <p>{SITE.tagline}</p>
          </div>

          <div className="footer__col">
            <h4>Studio</h4>
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#studio">Why us</a>
          </div>

          <div className="footer__col">
            <h4>Connect</h4>
            {SITE.social.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
            <a href={`mailto:${SITE.email}`}>Email</a>
          </div>

          <div className="footer__col">
            <h4>Visit</h4>
            <span>Hyderabad, India</span>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} {SITE.brand}. All rights reserved.</span>
          <span>Crafted with intent.</span>
        </div>
      </div>
    </footer>
  );
}
