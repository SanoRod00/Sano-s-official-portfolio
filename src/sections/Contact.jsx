import { Linkedin, Mail } from "lucide-react";

export const Contact = () => (
  <section id="contact" className="section-shell section-spacing">
    <h2 className="section-title">Contact</h2>
    <p className="contact__text">
      Have a project or a role in mind? Email me or write to me on LinkedIn.
    </p>
    <div className="btn-row">
      <a href="mailto:sanorodrigue8@gmail.com" className="btn btn--primary">
        <Mail aria-hidden="true" size={16} /> sanorodrigue8@gmail.com
      </a>
      <a
        href="https://www.linkedin.com/in/rodrigue-sano-ab3849331"
        target="_blank"
        rel="noreferrer"
        className="btn btn--secondary"
      >
        <Linkedin aria-hidden="true" size={16} /> LinkedIn
      </a>
    </div>
  </section>
);
