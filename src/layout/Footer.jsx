import { Link } from "react-router-dom";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

const footerLinks = [
  { label: "Projects", to: "/#projects" },
  { label: "Experience", to: "/#experience" },
  { label: "About", to: "/#about" },
  { label: "Skills", to: "/#skills" },
  { label: "Contact", to: "/#contact" },
];

const socialLinks = [
  { href: "https://github.com/SanoRod00", icon: Github, label: "GitHub" },
  { href: "https://www.linkedin.com/in/rodrigue-sano-ab3849331", icon: Linkedin, label: "LinkedIn" },
  { href: "mailto:sanorodrigue8@gmail.com", icon: Mail, label: "Email" },
];

const scrollToTop = () => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
};

export const Footer = () => (
  <footer className="section-shell">
    <div className="site-footer">
      <p>© {new Date().getFullYear()} Sano Rodrigue</p>

      <nav aria-label="Footer">
        {footerLinks.map((link) => (
          <Link key={link.label} to={link.to} className="site-nav__link">
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="site-footer__tools">
        {socialLinks.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith("http") ? "_blank" : undefined}
            rel={item.href.startsWith("http") ? "noreferrer" : undefined}
            aria-label={item.label}
            className="icon-btn"
          >
            <item.icon aria-hidden="true" size={16} />
          </a>
        ))}
        <button type="button" onClick={scrollToTop} className="icon-btn" aria-label="Back to top">
          <ArrowUp aria-hidden="true" size={16} />
        </button>
      </div>
    </div>
  </footer>
);
