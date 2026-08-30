import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="tag">Student Tech Community</p>

        <h1>
          Learn.
          <br />
          Build.
          <br />
          <span>Innovate.</span>
        </h1>

        <p className="hero-description">
          Join our technical community, participate in exciting events,
          learn new technologies and build amazing projects together.
        </p>

        <Link to="/events" className="primary-btn">
          Explore Events →
        </Link>
      </div>

      <div className="hero-card">
        <div className="acm-symbol">⌘</div>
        <h2>TechVerse</h2>
        <p>Empowering the World Through Coding</p>
      </div>
    </section>
  );
}

export default Hero;