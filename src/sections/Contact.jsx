import { motion } from "framer-motion";
import { Linkedin, Mail } from "lucide-react";

const contacts = [
  {
    label: "sanorodrigue8@gmail.com",
    href: "mailto:sanorodrigue8@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rodrigue-sano-ab3849331",
    icon: Linkedin,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export const Contact = () => {
  return (
    <section id="contact" className="section-shell section-spacing">
      <div className="mx-auto max-w-4xl text-center">
        <motion.header
          className="mb-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={fadeUp}
        >
          <h2 className="section-title">Contact</h2>
          <p className="mt-4 text-base text-secondary md:text-lg">
            Have a project or a role in mind? Email me or write to me on LinkedIn.
          </p>
        </motion.header>

        <motion.div
          className="frost-card p-4 shadow-sm md:p-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={fadeUp}
        >
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-8">
            {contacts.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-base font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface-muted md:text-lg"
              >
                <item.icon aria-hidden="true" size={16} />
                {item.label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
