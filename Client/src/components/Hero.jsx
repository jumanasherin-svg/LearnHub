import './Hero.css'

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <span className="hero-badge">
          ✨ Your learning journey starts here
        </span>

        <h1>
          Learn Something
          <span> New Every Day</span>
        </h1>

        <p>
          Discover amazing courses, develop new skills
          and achieve your learning goals with LearnHub.
        </p>

        <button className="explore-btn">
          Explore Courses →
        </button>

      </div>

      <div className="hero-image">

        <div className="hero-card">
          <span>🎓</span>
          <h2>Learn. Grow. Succeed.</h2>
          <p>Your future starts today!</p>
        </div>

        <div className="floating-icon">📚</div>
        <div className="floating-icon second">💜</div>

      </div>

    </section>
  );
}

export default Hero;
