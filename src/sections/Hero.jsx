import { ArrowDown } from "lucide-react";
import { StationBoard } from "@/components/StationBoard";

export const Hero = () => (
  <section className="section-shell hero" aria-labelledby="hero-title">
    <div className="hero__main">
      <div>
        <h1 id="hero-title">Full-stack developer who stays with a problem until it works</h1>
        <p className="hero__subline">
          I'm Sano Rodrigue, based in Rwanda. I build web apps and backends with React, Node.js,
          PostgreSQL and Python. Software Engineering student at African Leadership University,
          specialising in Machine Learning.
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
        <StationBoard />
        <figcaption className="hero__caption">
          Each press locks a different rider in PostgreSQL
        </figcaption>
      </figure>
    </div>
  </section>
);
