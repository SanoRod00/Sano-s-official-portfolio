import { Link, useLocation } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const getInitialTheme = () => {
  const stored = localStorage.getItem("theme");
  if (stored === "dark" || stored === "light") {
    return stored;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

export const TopNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const [theme, setTheme] = useState(getInitialTheme);
  const location = useLocation();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== "/") {
      return;
    }

    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!sections.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-38% 0px -45% 0px", threshold: [0.2, 0.4, 0.65] }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [location.pathname]);

  const toSection = (id) => `/#${id}`;

  return (
    <header className={`site-nav${isScrolled || isOpen ? " site-nav--scrolled" : ""}`}>
      <div className="section-shell">
        <div className="site-nav__bar">
          <Link to="/" className="site-nav__name">
            Sano Rodrigue
          </Link>

          <nav className="site-nav__links" aria-label="Main">
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={toSection(item.id)}
                aria-current={
                  location.pathname === "/" && activeSection === item.id ? "true" : undefined
                }
                className="site-nav__link"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="site-nav__tools">
            <button
              type="button"
              aria-label={theme === "dark" ? "Use light theme" : "Use dark theme"}
              onClick={() => setTheme((curr) => (curr === "dark" ? "light" : "dark"))}
              className="icon-btn"
            >
              {theme === "dark" ? <Sun aria-hidden="true" size={16} /> : <Moon aria-hidden="true" size={16} />}
            </button>

            <Link to={toSection("contact")} className="btn btn--secondary btn--small site-nav__cta">
              Hire me
            </Link>

            <button
              type="button"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsOpen((curr) => !curr)}
              className="icon-btn site-nav__menu-button"
            >
              {isOpen ? <X aria-hidden="true" size={16} /> : <Menu aria-hidden="true" size={16} />}
            </button>
          </div>
        </div>

        {isOpen ? (
          <nav id="mobile-menu" className="site-nav__menu" aria-label="Main">
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={toSection(item.id)}
                onClick={() => setIsOpen(false)}
                className="site-nav__link"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to={toSection("contact")}
              onClick={() => setIsOpen(false)}
              className="btn btn--secondary"
            >
              Hire me
            </Link>
          </nav>
        ) : null}
      </div>
    </header>
  );
};
