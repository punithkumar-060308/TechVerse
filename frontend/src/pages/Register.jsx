import RegistrationForm from "../components/RegistrationForm";

function Register() {
  return (
    <main className="page">
      <section className="registration-section">
        <div className="registration-info">
          <p className="tag">JOIN THE COMMUNITY</p>

          <h1>Register for an Event</h1>

          <p>
            Fill in your details below to register for an Student Tech Community.
          </p>

          <div className="info-item">
            <strong>🚀 Learn</strong>
            <p>
              Learn from workshops and technical sessions.
            </p>
          </div>

          <div className="info-item">
            <strong>💻 Build</strong>
            <p>
              Work on projects and solve real-world problems.
            </p>
          </div>

          <div className="info-item">
            <strong>🤝 Connect</strong>
            <p>
              Connect with students interested in technology.
            </p>
          </div>
        </div>

        <div className="registration-form-container">
          <RegistrationForm />
        </div>
      </section>
    </main>
  );
}

export default Register;