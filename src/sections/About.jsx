export const About = () => (
  <section id="about" className="section-shell section-spacing">
    <h2 className="section-title">About</h2>
    <div className="about">
      <img
        className="about__photo"
        src="/hero-profile.jpg"
        alt="Portrait of Sano Rodrigue"
        width="1100"
        height="1400"
        loading="lazy"
        decoding="async"
      />
      <div className="about__text">
        <p>
          I'm a full-stack developer from Rwanda. I build React interfaces, the Node.js and
          PostgreSQL backends behind them, and the data work around them, from first idea to
          deployment.
        </p>
        <p>
          Studying Software Engineering at African Leadership University, specialising in Machine
          Learning.
        </p>
        <p>I'm open to remote work.</p>
      </div>
    </div>
  </section>
);
