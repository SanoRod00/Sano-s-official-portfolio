const roles = [
  {
    title: "Technical Intern, GlobX Commerce Ltd (Odoo Silver Partner)",
    location: "Kigali",
    dates: "Jul 2026 to Oct 2026",
    bullets: [
      "Python data pipelines (pandas, openpyxl) validating and migrating 9,000+ ERP records, with idempotent imports so re-runs are safe.",
      "Designed a compliance module's data model, workflow states and security rules.",
      "Traced a VAT misconfiguration that overstated one client's ledger by about 9.9M RWF and wrote up the fix.",
    ],
  },
  {
    title: "Web Developer, Uburiza Solution",
    location: "Remote",
    dates: "Jan 2026 to Present",
    bullets: [
      "Develop and deploy production React, Node.js and PostgreSQL applications.",
      "Own releases, monitoring and iterative improvements.",
    ],
  },
  {
    title: "ICT Instructor, Bridge TVET Program",
    location: "Kigali",
    dates: "Mar 2026 to May 2026",
    bullets: [
      "Built the Level 5 Computer Systems and Architecture curriculum (hardware, PCB basics, PLC logic).",
      "Designed embedded systems teaching with a PCB-first approach.",
      "Authored national practical exam materials, including a smart irrigation task.",
      "Taught PLC ladder logic to students with no technical background.",
    ],
  },
];

export const Experience = () => (
  <section id="experience" className="section-shell section-spacing experience-section">
    <header className="section-heading">
      <p className="section-label">Work, education and leadership</p>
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
