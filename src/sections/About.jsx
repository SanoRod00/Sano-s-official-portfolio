import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export const About = () => {
  return (
    <section id="about" className="section-shell section-spacing">
      <motion.header
        className="mb-12 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={fadeUp}
      >
        <h2 className="section-title">About</h2>
      </motion.header>

      <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <motion.div
          className="relative"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <div className="photo-shell">
            <img
              src="/hero-profile.jpg"
              alt="Portrait of Sano Rodrigue"
              width="1100"
              height="1400"
              loading="lazy"
              decoding="async"
              className="photo-image"
            />
          </div>
        </motion.div>

        <motion.div
          className="space-y-8"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.p className="text-[0.9375rem] leading-6 text-secondary" variants={fadeUp}>
            I'm a full-stack developer from Rwanda. I build React interfaces, the Node.js and PostgreSQL backends behind them, and the data work around them, from first idea to deployment.
          </motion.p>
          <motion.p className="text-[0.9375rem] leading-6 text-secondary" variants={fadeUp}>
            Studying Software Engineering at African Leadership University, specialising in Machine Learning.
          </motion.p>
          <motion.p className="text-[0.9375rem] leading-6 text-secondary" variants={fadeUp}>
            I'm open to remote work.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};
