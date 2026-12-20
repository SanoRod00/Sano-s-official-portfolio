import { ArrowDown, ArrowUpRight } from "lucide-react";

const proofPoints = [
  { value: "9,000+", label: "ERP records validated and migrated" },
  { value: "~9.9M RWF", label: "Ledger overstatement traced to a VAT misconfiguration" },
  { value: "EjoLabs 2026", label: "Winning team" },
];

export const Hero = () => (
  <section className="portfolio-hero" aria-labelledby="hero-title">
    <div className="portfolio-hero__inner">
      <div className="portfolio-hero__main">
        <div className="portfolio-hero__copy">
          <p className="portfolio-hero__identity">Sano Rodrigue <span aria-hidden="true">·</span> Kigali, Rwanda</p>
          <h1 id="hero-title">I build software that holds up when it counts.</h1>
          <p className="portfolio-hero__subline">
            Full stack engineer in Kigali, from circuit boards to production databases.
          </p>
          <div className="portfolio-hero__actions">
            <a className="portfolio-hero__action portfolio-hero__action--primary" href="#projects">
              See selected work <ArrowDown aria-hidden="true" size={16} />
            </a>
            <a className="portfolio-hero__action portfolio-hero__action--secondary" href="#contact">
              Contact me <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>

        <figure className="portfolio-hero__visual">
          <figcaption className="portfolio-hero__visual-caption">
            <span>Featured work</span>
            <strong>SharijaVuba</strong>
            <span>Event-sourced queue backend</span>
          </figcaption>
          <img
            className="portfolio-hero__project-image"
            src="/projects/sharijavuba.png"
            alt="SharijaVuba rider queue and station dashboard interfaces"
            width="1877"
            height="1173"
            fetchPriority="high"
            decoding="async"
          />
          <img
            className="portfolio-hero__portrait"
            src="/hero-profile.jpg"
            alt="Portrait of Sano Rodrigue"
            width="920"
            height="1150"
            decoding="async"
          />
        </figure>
      </div>

      <ul className="portfolio-hero__proof" aria-label="Selected results">
        {proofPoints.map((point) => (
          <li key={point.value}>
            <strong>{point.value}</strong>
            <span>{point.label}</span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
