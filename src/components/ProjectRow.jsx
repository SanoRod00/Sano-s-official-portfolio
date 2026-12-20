import { Link } from "react-router-dom";
import { LogLine } from "@/components/LogLine";
import { Status } from "@/components/Status";
import { Stack } from "@/components/Stack";

/* One project as a ledger entry: name and date, what it does, then its own image */
export const ProjectRow = ({ project, text, titleTag = "h3" }) => {
  const Heading = titleTag;

  return (
    <li>
      <Link
        to={`/projects/${project.slug}`}
        className={`ledger__row ledger__row--link${project.heroImage ? " ledger__row--media" : ""}`}
      >
        <div className="ledger__head">
          <Heading>{project.title}</Heading>
          <LogLine date={project.date} text={project.event} />
          {project.status ? <Status>{project.status}</Status> : null}
        </div>
        <div className="ledger__body">
          <p>{text}</p>
          {project.role ? <p className="ledger__note">{project.cardRole ?? project.role}</p> : null}
          <Stack items={project.categories} />
        </div>
        {project.heroImage ? (
          <img
            className={`ledger__image${project.heroImagePortrait ? " ledger__image--portrait" : ""}`}
            src={project.heroImage}
            alt={project.heroImageAlt ?? `${project.title} project image`}
            loading="lazy"
            decoding="async"
          />
        ) : null}
      </Link>
    </li>
  );
};
