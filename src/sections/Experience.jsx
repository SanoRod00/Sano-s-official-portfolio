import { LogLine } from "@/components/LogLine";

const roles = [
  {
    title: "Technical Intern, GlobX Commerce Ltd",
    location: "Odoo Silver Partner, Kigali",
    dates: "2026-07 to 2026-10",
    bullets: [
      "Migrated invoices, bills and contacts into Odoo for hotel and logistics clients, with Python imports that are safe to re-run",
      "Traced failed imports to their causes, including a VAT setting that overstated a client ledger",
      "Scoped Odoo CRM, Sales and Website modules in functional requirements documents",
    ],
  },
  {
    title: "Web Developer, Uburiza Solution",
    location: "Remote",
    dates: "2026-01 to 2026-09",
    bullets: ["Built production web apps with React, Node.js and PostgreSQL"],
  },
  {
    title: "ICT Instructor, Bridge TVET Program",
    location: "Kigali",
    dates: "2026-03 to 2026-05",
    bullets: [
      "Built the Level 5 Computer Systems and Architecture curriculum",
      "Wrote national exam materials, including a smart irrigation task",
      "Taught PLC ladder logic to students with no technical background",
    ],
  },
];

export const Experience = () => (
  <section id="experience" className="section-shell section-spacing">
    <h2 className="section-title">Experience</h2>

    <ol className="ledger">
      {roles.map((role) => (
        <li className="ledger__row" key={role.title}>
          <div className="ledger__head">
            <LogLine date={role.dates} text={role.location} />
          </div>
          <div className="ledger__body">
            <h3>{role.title}</h3>
            <ul className="ledger__list">
              {role.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
            </ul>
          </div>
        </li>
      ))}
      <li className="ledger__row">
        <div className="ledger__head">
          <h3>Education and certifications</h3>
        </div>
        <div className="ledger__body">
          <ul className="ledger__list">
            <li>BSc Software Engineering, African Leadership University, expected May 2028</li>
            <li>Rwanda Advanced Certificate of Education in Mathematics, Computer Science and Economics, Rwamagana Leaders' School, 2024</li>
            <li>Full Stack Web Development Level 2, Tech Tonic Africa</li>
            <li>Pathway Foundations, ALX</li>
          </ul>
        </div>
      </li>
      <li className="ledger__row">
        <div className="ledger__head">
          <h3>Leadership</h3>
        </div>
        <div className="ledger__body">
          <ul className="ledger__list">
            <li>Technical Lead, ALU team, CFA Institute Research Challenge, 2026 to 2027: 3-statement model, DCF and comparables valuation</li>
            <li>Proposed embedded systems workshops in Ngoma district, in a Millennium Fellowship application</li>
          </ul>
        </div>
      </li>
    </ol>
  </section>
);
