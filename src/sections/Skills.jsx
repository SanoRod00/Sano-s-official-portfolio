import { skillCategories } from "@/data/skills";

const SkillGroup = ({ group }) => (
  <details className="skill-group">
    <summary className="skill-group__summary">
      <span>
        <strong>{group.title}</strong>
        <span className="skill-group__proof">{group.proof}</span>
      </span>
      <span className="skill-group__toggle" aria-hidden="true" />
    </summary>
    <ul className="skill-group__tools">
      {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
    </ul>
  </details>
);

export const Skills = () => (
  <section id="skills" className="section-shell section-spacing skills-section">
    <header className="section-heading">
      <p className="section-label">What I Work With</p>
      <h2 className="section-title">Skills</h2>
    </header>
    <div className="skill-groups">
      {skillCategories.map((group) => <SkillGroup key={group.title} group={group} />)}
    </div>
  </section>
);
