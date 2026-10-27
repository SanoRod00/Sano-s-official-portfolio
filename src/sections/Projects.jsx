import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projects, secondaryProjects } from "@/data/projects";

const featuredProjects = [
  projects.find((project) => project.id === "sharijavuba"),
  projects.find((project) => project.id === "polyvoice"),
  projects.find((project) => project.id === "beatsapp"),
].filter(Boolean);

const [leadProject, ...secondaryFeatured] = featuredProjects;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13 } },
};

const StackTags = ({ items, className = "" }) => (
  <ul className={`project-preview__stack ${className}`} aria-label="Technology stack">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const getStack = (project) =>
  project.id === "sharijavuba"
    ? project.categories
    : project.techStack.map((technology) => technology.name);

const ProjectImage = ({ project, lead = false }) => (
  <img
    className={`project-preview__image${lead ? " project-preview__image--lead" : ""}${
      project.previewImageFit === "contain" ? " project-preview__image--contain" : ""
    }`}
    src={project.heroImage}
    alt={project.previewImageAlt ?? `${project.title} project image`}
    loading={lead ? "eager" : "lazy"}
    decoding="async"
  />
);

const ProjectLink = ({ project, children, className }) => (
  <Link to={`/projects/${project.slug}`} className={className}>
    {children}
  </Link>
);

const SecondaryProject = ({ project, index }) => (
  <motion.article
    className="project-preview project-preview--secondary"
    variants={fadeUp}
    whileHover={{ y: -6, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
  >
    <ProjectLink project={project} className="project-preview__link project-preview__link--secondary">
      <ProjectImage project={project} />
      <div className="project-preview__body">
        <p className="project-preview__index">0{index + 2} / FEATURED</p>
        <h3>{project.title}</h3>
        <p className="project-preview__outcome">{project.previewOutcome}</p>
        <p className="project-preview__contribution">
          <span>Role</span>
          {project.role ?? "Not stated in the project data."}
        </p>
        <StackTags items={getStack(project)} />
        <span className="project-preview__read-more">
          Read case study <ArrowUpRight aria-hidden="true" size={16} />
        </span>
      </div>
    </ProjectLink>
  </motion.article>
);

export const Projects = () => (
  <section id="projects" className="section-shell section-spacing project-work">
    <motion.header
      className="project-work__header"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={fadeUp}
    >
      <p className="section-label">Selected work</p>
      <h2 className="section-title">Projects</h2>
    </motion.header>

    <motion.div
      className="project-preview__featured-list"
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <motion.article
        className="project-preview project-preview--lead"
        variants={fadeUp}
        whileHover={{ y: -6, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
      >
        <ProjectLink project={leadProject} className="project-preview__link project-preview__link--lead">
          <div className="project-preview__media project-preview__media--lead">
            <ProjectImage project={leadProject} lead />
          </div>
          <div className="project-preview__body project-preview__body--lead">
            <p className="project-preview__index">01 / LEAD PROJECT</p>
            <h3>{leadProject.title}</h3>
            <p className="project-preview__award">{leadProject.hackathonLabel}</p>
            <p className="project-preview__outcome">{leadProject.previewOutcome}</p>
            <p className="project-preview__contribution">
              <span>My contribution</span>
              {leadProject.role}
            </p>
            <StackTags items={getStack(leadProject)} />
            <span className="project-preview__read-more">
              Read case study <ArrowUpRight aria-hidden="true" size={17} />
            </span>
          </div>
        </ProjectLink>
      </motion.article>

      <motion.div className="project-preview__secondary-grid" variants={stagger}>
        {secondaryFeatured.map((project, index) => (
          <SecondaryProject key={project.id} project={project} index={index} />
        ))}
      </motion.div>
    </motion.div>

    <section className="more-work" aria-labelledby="more-work-title">
      <div className="more-work__heading">
        <div>
          <p className="section-label">Also built and taught</p>
          <h3 id="more-work-title">More work</h3>
        </div>
        <p>Additional projects, shown with the details available in the CV.</p>
      </div>

      <ul className="more-work__list">
        {secondaryProjects.map((project) => (
          <li key={project.title} className="more-work__item">
            <div className="more-work__main">
              <div className="more-work__title-row">
                <h4>
                  {project.detailPath ? (
                    <Link to={project.detailPath}>{project.title}</Link>
                  ) : (
                    project.title
                  )}
                </h4>
                {project.role ? <span>{project.role}</span> : null}
              </div>
              <p>{project.summary}</p>
              {!project.detailPath ? (
                <span className="more-work__detail-note">Case study not available in the project data.</span>
              ) : null}
            </div>
            <StackTags items={project.stack} className="more-work__stack" />
          </li>
        ))}
      </ul>
    </section>

    <div className="project-work__all">
      <Link to="/projects" className="ghost-btn">
        View all projects <ArrowUpRight aria-hidden="true" className="ml-2 h-4 w-4" />
      </Link>
    </div>
  </section>
);
