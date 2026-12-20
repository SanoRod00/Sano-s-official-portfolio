import { skillCategories } from "@/data/skills";

export const Skills = () => (
  <section id="skills" className="section-shell section-spacing">
    <h2 className="section-title">Skills</h2>
    <ul className="ledger">
      {skillCategories.map((group) => (
        <li key={group.title} className="ledger__row ledger__row--compact">
          <div className="ledger__head">
            <h3>{group.title}</h3>
          </div>
          <div className="ledger__body">
            <p>{group.skills.join(", ")}</p>
            <p className="ledger__note">{group.proof}</p>
          </div>
        </li>
      ))}
    </ul>
  </section>
);
