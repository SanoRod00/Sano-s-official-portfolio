import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { projects } from "@/data/projects";
import { LogLine } from "@/components/LogLine";
import { Status } from "@/components/Status";
import { SEO } from "@/components/SEO";

export const ProjectDetail = () => {
  const { slug } = useParams();
  const project = projects.find((entry) => entry.slug === slug);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  return (
    <>
      <SEO path={`/projects/${project.slug}`} />

      <article className="section-shell section-spacing case">
        <Link to="/projects" className="back-link">
          <ArrowLeft aria-hidden="true" size={16} />
          All projects
        </Link>

        <header className="case-head">
          <div>
            <h1 className="page-title">{project.title}</h1>
            <LogLine date={project.date} text={project.event} />
            {project.status && <Status>{project.status}</Status>}
          </div>
          <p className="case-head__tagline">{project.tagline}</p>
          {project.role && <p>{project.role}</p>}

          <div className="btn-row">
            {project.devpostUrl ? (
              <a href={project.devpostUrl} target="_blank" rel="noreferrer" className="btn btn--primary">
                Devpost <ExternalLink aria-hidden="true" size={16} />
              </a>
            ) : project.liveUrl ? (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn--primary">
                {project.liveLabel ?? "Live demo"} <ExternalLink aria-hidden="true" size={16} />
              </a>
            ) : null}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn btn--secondary">
                Source code <Github aria-hidden="true" size={16} />
              </a>
            )}
            {project.hackathonUrl && (
              <a href={project.hackathonUrl} target="_blank" rel="noreferrer" className="btn btn--secondary">
                Hackathon <ExternalLink aria-hidden="true" size={16} />
              </a>
            )}
          </div>
        </header>

        {project.heroImage && !project.heroImagePortrait && (
          <img
            src={project.heroImage}
            alt={project.heroImageAlt ?? project.title}
            className="case-image"
          />
        )}

        {project.screenshots?.length > 0 && (
          <section className="case-screens" aria-label="Screens">
            {project.heroImagePortrait && <img src={project.heroImage} alt={project.heroImageAlt} />}
            {project.screenshots.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={project.screenshotAlts?.[i] ?? `${project.title} screen ${i + 1}`}
                loading="lazy"
                decoding="async"
              />
            ))}
          </section>
        )}

        <div className="case-body">
          <div className="case-body__main">
            <section>
              <h2>Problem</h2>
              <p>{project.problem}</p>
            </section>

            <section>
              <h2>Solution</h2>
              <p>{project.solution}</p>
            </section>

            {project.howItWorks && (
              <section>
                <h2>How it works</h2>
                <ol>
                  {project.howItWorks.map((item) => <li key={item}>{item}</li>)}
                </ol>
              </section>
            )}

            {project.results && (
              <section>
                <h2>Results</h2>
                <p>{project.results}</p>
              </section>
            )}

            {project.nextSteps && (
              <section>
                <h2>What's next</h2>
                <ul>
                  {project.nextSteps.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </section>
            )}
          </div>

          <aside className="case-body__aside">
            <section>
              <h2>Features</h2>
              {project.plannedFeatures && <h3><Status tone="built">Built</Status></h3>}
              <ul>
                {project.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              {project.plannedFeatures && (
                <>
                  <h3><Status tone="planned">Planned</Status></h3>
                  <ul>
                    {project.plannedFeatures.map((feature) => <li key={feature}>{feature}</li>)}
                  </ul>
                </>
              )}
            </section>

            <section>
              <h2>Tech stack</h2>
              <ul>
                {project.techStack.map((tech) => <li key={tech.name}>{tech.name}</li>)}
              </ul>
            </section>
          </aside>
        </div>
      </article>
    </>
  );
};
