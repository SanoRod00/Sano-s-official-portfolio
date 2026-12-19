import { projects } from "@/data/projects";
import { ProjectRow } from "@/components/ProjectRow";
import { SEO } from "@/components/SEO";

export const ProjectsPage = () => (
  <>
    <SEO path="/projects" />

    <section className="section-shell section-spacing">
      <h1 className="section-title">Projects</h1>
      <ul className="ledger">
        {projects.map((project) => (
          <ProjectRow key={project.id} project={project} text={project.description} titleTag="h2" />
        ))}
      </ul>
    </section>
  </>
);
