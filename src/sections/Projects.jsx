import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { LogLine } from "@/components/LogLine";
import { ProjectRow } from "@/components/ProjectRow";
import { Stack } from "@/components/Stack";
import { projects, secondaryProjects } from "@/data/projects";

const findProject = (id) => projects.find((project) => project.id === id);

const leadProject = findProject("sharijavuba");
const featuredProjects = [findProject("bridgely"), findProject("beatsapp")];

export const Projects = () => (
  <section id="projects" className="section-shell section-spacing">
    <h2 className="section-title">Projects</h2>

    <Link to={`/projects/${leadProject.slug}`} className="lead-project">
      <img
        className="lead-project__image"
        src={leadProject.heroImage}
        alt={leadProject.previewImageAlt}
        width="1877"
        height="1173"
        loading="lazy"
        decoding="async"
      />
      <div className="lead-project__body">
        <h3>{leadProject.title}</h3>
        <LogLine date={leadProject.date} text={leadProject.event} />
        <p className="lead-project__outcome">{leadProject.previewOutcome}</p>
        <p className="ledger__note">{leadProject.role}</p>
        <Stack items={leadProject.categories} />
        <span className="read-more">
          Read case study <ArrowUpRight aria-hidden="true" size={16} />
        </span>
      </div>
    </Link>

    <ul className="ledger">
      {featuredProjects.map((project) => (
        <ProjectRow key={project.id} project={project} text={project.previewOutcome} />
      ))}
    </ul>

    <section className="subsection" aria-labelledby="more-work-title">
      <h3 id="more-work-title">More work</h3>
      <ul className="ledger">
        {secondaryProjects.map((project) => (
          <li key={project.title} className="ledger__row">
            <div className="ledger__head">
              <h4>{project.title}</h4>
              <LogLine date={project.date} text={project.role} />
            </div>
            <div className="ledger__body">
              <p>{project.summary}</p>
              <Stack items={project.stack} />
            </div>
          </li>
        ))}
      </ul>
    </section>

    <div className="section-foot">
      <Link to="/projects" className="btn btn--secondary">
        All projects <ArrowUpRight aria-hidden="true" size={16} />
      </Link>
    </div>
  </section>
);
