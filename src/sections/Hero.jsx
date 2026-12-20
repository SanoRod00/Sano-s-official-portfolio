import { ArrowDown, ArrowUpRight } from "lucide-react";

const proofPoints = [
  { value: "2026-08-28", label: "First place, EjoLabs STP'26 hackathon, SharijaVuba" },
  { value: "2026-07 to 2026-10", label: "Traced a VAT error that overstated a ledger by about 9.9M RWF, GlobX" },
];

export const Hero = () => (
  <section className="portfolio-hero" aria-labelledby="hero-title">
    <div className="portfolio-hero__inner">
      <div className="portfolio-hero__main">
        <div className="portfolio-hero__copy">
          <h1 id="hero-title">Full-stack developer for systems where the records have to be right</h1>
          <p className="portfolio-hero__subline">
            I'm Sano Rodrigue, based in Rwanda. I work on queues, APIs and ERP data with React, Node.js, PostgreSQL and Python.
          </p>
          <div className="portfolio-hero__actions">
            <a className="portfolio-hero__action portfolio-hero__action--primary" href="#projects">
              See projects <ArrowDown aria-hidden="true" size={16} />
            </a>
            <a className="portfolio-hero__action portfolio-hero__action--secondary" href="#contact">
              Contact me <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>

        <figure className="portfolio-hero__visual">
          <figcaption className="portfolio-hero__visual-caption">
            <span>Project</span>
            <strong>SharijaVuba</strong>
            <span>Battery-swap queue</span>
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
