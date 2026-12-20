const roles = [
  {
    title: "Technical Intern, GlobX Commerce Ltd",
    location: "Odoo Silver Partner, Kigali",
    dates: "2026-07 to 2026-10",
    bullets: [
      "Worked on the Odoo technical track: Python, PostgreSQL, the Odoo ORM and module structure.",
      "Migrated 9,000+ records into Odoo Accounting for hotel and logistics clients, covering customer invoices, vendor bills and contacts. Used Python, pandas and openpyxl to clean, validate and map CSV and Excel files to Odoo's data model. Imports are idempotent, so re-runs are safe.",
      "Diagnosed failed imports at the data model level: field mapping, many2one matching on partners and accounts, duplicate partner records, VAT included in prices or added on top, and date formats.",
      "Traced a VAT misconfiguration that overstated one client's ledger by about 9.9M RWF and wrote up the fix.",
      "Designed a FICA/KYC compliance module for Odoo, with data models, a verification workflow and security rules. This is a design only, not a built module.",
      "Wrote Functional Requirements Documents that scoped the Website, CRM and Sales modules for clients.",
    ],
  },
  {
    title: "Web Developer, Uburiza Solution",
    location: "Remote",
    dates: "2026-01 to present",
    bullets: [
      "Develop and deploy React, Node.js and PostgreSQL applications that run in production.",
      "Own releases, monitoring and ongoing improvements.",
    ],
  },
  {
    title: "ICT Instructor, Bridge TVET Program",
    location: "Kigali",
    dates: "2026-03 to 2026-05",
    bullets: [
      "Built the Level 5 Computer Systems and Architecture curriculum, covering hardware, PCB basics and PLC logic.",
      "Designed embedded systems teaching with a PCB-first approach.",
      "Authored national practical exam materials, including a smart irrigation task.",
      "Taught PLC ladder logic to students with no technical background.",
    ],
  },
];

export const Experience = () => (
  <section id="experience" className="section-shell section-spacing experience-section">
    <header className="section-heading">
      <h2 className="section-title">Experience</h2>
    </header>

    <ol className="experience-timeline">
      {roles.map((role) => (
        <li className="experience-entry" key={role.title}>
          <div className="experience-entry__heading">
            <div>
              <h3>{role.title}</h3>
              <p>{role.location}</p>
            </div>
            <time>{role.dates}</time>
          </div>
          <ul>
            {role.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
          </ul>
        </li>
      ))}
    </ol>

    <div className="experience-secondary">
      <section aria-labelledby="education-title">
        <h3 id="education-title">Education and certifications</h3>
        <ul>
          <li>African Leadership University, Kigali: BSc Software Engineering, expected May 2028</li>
          <li>Rwanda Advanced Certificate of Education, 2024 (Mathematics, Computer Science, Economics), Rwamagana Leaders' School</li>
          <li>Certifications: Full Stack Web Development Level 2 (Tech Tonic Africa); Pathway Foundations (ALX)</li>
        </ul>
      </section>
      <section aria-labelledby="leadership-title">
        <h3 id="leadership-title">Leadership</h3>
        <ul>
          <li>Technical Lead, CFA Institute Research Challenge, ALU team, 2026 to 2027 (3-statement model, DCF and comparables valuation)</li>
          <li>Proposed embedded systems workshops for students in Ngoma district (Millennium Fellowship application)</li>
        </ul>
      </section>
    </div>
  </section>
);
