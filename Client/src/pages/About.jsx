
function About() {
  return (
    <div className="about-page">

      <section className="about-hero">
        <span className="about-badge">
          💜 Welcome to LearnHub
        </span>

        <h1>
          Empowering Minds,
          <span> Inspiring Futures</span>
        </h1>

        <p>
          We believe learning should be simple,
          accessible and enjoyable for everyone.
          Discover new skills and grow with us.
        </p>
      </section>

      <section className="about-content">

        <div className="about-card">
          <span>🎯</span>
          <h2>Our Mission</h2>
          <p>
            To make quality education accessible
            to everyone through engaging courses
            and practical learning experiences.
          </p>
        </div>

        <div className="about-card">
          <span>🌟</span>
          <h2>Our Vision</h2>
          <p>
            To build a community of lifelong
            learners who are confident,
            creative and ready for the future.
          </p>
        </div>

        <div className="about-card">
          <span>💡</span>
          <h2>Our Values</h2>
          <p>
            We value creativity, curiosity,
            continuous improvement and
            knowledge sharing.
          </p>
        </div>

      </section>

    </div>
  );
}

export default About;
