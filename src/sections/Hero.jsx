import { ArrowDown } from "lucide-react";
import { LogLine } from "@/components/LogLine";

const results = [
  { date: "2026-08-28", text: "First place, EjoLabs STP'26 hackathon, SharijaVuba" },
  {
    date: "2026-07 to 2026-10",
    text: "Traced a VAT error that overstated a ledger by about 9.9M RWF, GlobX",
  },
];

export const Hero = () => (
  <section className="section-shell hero" aria-labelledby="hero-title">
    <div className="hero__main">
      <div>
        <h1 id="hero-title">Full-stack developer for systems where the records have to be right</h1>
        <p className="hero__subline">
          I'm Sano Rodrigue, based in Rwanda. I work on queues, APIs and ERP data with React,
          Node.js, PostgreSQL and Python.
        </p>
        <div className="btn-row">
          <a className="btn btn--primary" href="#projects">
            See projects <ArrowDown aria-hidden="true" size={16} />
          </a>
          <a className="btn btn--secondary" href="#contact">
            Contact me
          </a>
        </div>
      </div>

      <figure className="hero__visual">
        <img
          src="/projects/sharijavuba.png"
          alt="SharijaVuba rider queue and station dashboard interfaces"
          width="1877"
          height="1173"
          fetchPriority="high"
          decoding="async"
        />
      </figure>
    </div>

    <ul className="hero__log" aria-label="Selected results">
      {results.map((result) => (
        <li key={result.date}>
          <LogLine {...result} />
        </li>
      ))}
    </ul>
  </section>
);
