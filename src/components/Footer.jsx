import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div>
        <h3>Student Tech Community</h3>

        <p>
          Building the next generation of technology enthusiasts.
        </p>
      </div>

      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/events">Events</Link>
        <Link to="/register">Register</Link>
      </div>

      <p className="copyright">
        © 2026 Student Tech Community
      </p>
    </footer>
  );
}

export default Footer;