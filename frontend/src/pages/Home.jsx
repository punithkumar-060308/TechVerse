import Hero from "../components/Hero";

function Home() {
  return (
    <>
      <Hero />

      <section className="about-section">
        <div className="section-heading">
          <p className="tag">ABOUT US</p>

          <h2>Building a Stronger Tech Community</h2>

          <p>
            ACM Student Chapter brings together students who are passionate
            about computing, technology, innovation and learning.
          </p>
        </div>

        <div className="about-cards">
          <div className="about-card">
            <h3>Learn</h3>

            <p>
              Workshops, technical sessions and hands-on learning
              opportunities.
            </p>
          </div>

          <div className="about-card">
            <h3>Innovate</h3>

            <p>
              Turn ideas into real-world projects and solutions.
            </p>
          </div>

          <div className="about-card">
            <h3>Connect</h3>

            <p>
              Connect with students, developers and technology
              enthusiasts.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;