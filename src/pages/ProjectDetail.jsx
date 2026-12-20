import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { projects } from "@/data/projects";
import { SEO } from "@/components/SEO";

export const ProjectDetail = () => {
  const { slug } = useParams();
  const project = projects.find((entry) => entry.slug === slug);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  return (
    <>
      <SEO title={project.title} description={project.description} image={project.heroImage} />

      <article className="section-shell section-spacing">
        <Link
          to="/projects"
          className="mb-8 inline-flex items-center gap-2 text-base font-medium text-secondary transition-colors duration-200 hover:text-foreground"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          All projects
        </Link>

        <header className="mb-12 reveal space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-4xl font-medium leading-tight">{project.title}</h1>
            {project.statusBadge && (
              <span className="rounded-full border border-border bg-surface px-3 py-1 text-sm font-medium text-foreground">
                {project.statusBadge}
              </span>
            )}
          </div>

          {project.event && (
            <p className="text-sm font-medium text-primary">
              {project.event}
            </p>
          )}

          {project.role && (
            <p className="text-base text-secondary">Role: <span className="font-medium text-foreground">{project.role}</span></p>
          )}

          <p className="text-lg leading-7 text-secondary">{project.tagline}</p>

          <div className="flex flex-wrap gap-3 pt-2">
            {project.devpostUrl ? (
              <a href={project.devpostUrl} target="_blank" rel="noreferrer" className="solid-btn">
                Devpost
                <ExternalLink aria-hidden="true" size={16} className="ml-2" />
              </a>
            ) : project.liveUrl ? (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="solid-btn">
                {project.liveLabel ?? "Live demo"}
                <ExternalLink aria-hidden="true" size={16} className="ml-2" />
              </a>
            ) : null}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noreferrer" className="ghost-btn">
                Source code
                <Github aria-hidden="true" size={16} className="ml-2" />
              </a>
            )}
            {project.hackathonUrl && (
              <a href={project.hackathonUrl} target="_blank" rel="noreferrer" className="ghost-btn">
                Hackathon
                <ExternalLink aria-hidden="true" size={16} className="ml-2" />
              </a>
            )}
          </div>
        </header>

        {project.heroImage && (
          <div className="reveal mb-12">
            <div className="photo-shell">
              <img
                src={project.heroImage}
                alt={project.heroImageAlt ?? project.title}
                width="1320"
                height="840"
                className="photo-image aspect-[16/10]"
              />
            </div>
          </div>
        )}

        {project.screenshots && project.screenshots.length > 0 && (
          <div className="reveal mb-12">
            <h2 className="mb-6 text-xl font-medium">Screens</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {project.screenshots.map((src, i) => (
                <div key={i} className="soft-card overflow-hidden">
                  <img
                    src={src}
                    alt={project.screenshotAlts?.[i] ?? `${project.title} screen ${i + 1}`}
                    className="w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr]">
          <section className="reveal soft-card p-6 md:p-8" style={{ animationDelay: "100ms" }}>
            <h2 className="text-xl font-medium">Problem</h2>
            <p className="mt-4 text-[0.9375rem] leading-6 text-secondary">{project.problem}</p>

            <h2 className="mt-8 text-xl font-medium">Solution</h2>
            <p className="mt-4 text-[0.9375rem] leading-6 text-secondary">{project.solution}</p>

            {project.howItWorks && (
              <>
                <h2 className="mt-8 text-xl font-medium">How it works</h2>
                <ol className="mt-4 list-decimal space-y-2 pl-6 text-[0.9375rem] leading-6 text-secondary">
                  {project.howItWorks.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </>
            )}

            <h2 className="mt-8 text-xl font-medium">Results</h2>
            <p className="mt-4 text-[0.9375rem] leading-6 text-secondary">{project.results}</p>

            {project.nextSteps && (
              <>
                <h2 className="mt-8 text-xl font-medium">What's next</h2>
                <ul className="mt-4 list-disc space-y-2 pl-6 text-[0.9375rem] leading-6 text-secondary">
                  {project.nextSteps.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}
          </section>

          <aside className="reveal space-y-6" style={{ animationDelay: "190ms" }}>
            <section className="soft-card p-6">
              <h3 className="text-lg font-medium">Tech stack</h3>
              <ul className="mt-4 space-y-2">
                {project.techStack.map((tech) => (
                  <li key={tech.name} className="text-[0.9375rem] leading-6 text-secondary">
                    {tech.name}
                  </li>
                ))}
              </ul>
            </section>

            <section className="soft-card p-6">
              <h3 className="text-lg font-medium">Features</h3>
              <ul className="mt-4 space-y-2">
                {project.features.map((feature) => (
                  <li key={feature} className="text-[0.9375rem] leading-6 text-secondary">
                    {feature}
                  </li>
                ))}
              </ul>
            </section>

            {project.plannedFeatures && (
              <section className="soft-card p-6">
                <h3 className="text-lg font-medium">Planned</h3>
                <p className="mt-2 text-base text-secondary">Not built yet</p>
                <ul className="mt-4 space-y-2">
                  {project.plannedFeatures.map((feature) => (
                    <li key={feature} className="text-[0.9375rem] leading-6 text-secondary">{feature}</li>
                  ))}
                </ul>
              </section>
            )}
          </aside>
        </div>
      </article>
    </>
  );
};
