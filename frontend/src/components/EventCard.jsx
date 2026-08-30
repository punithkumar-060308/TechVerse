import { Link } from "react-router-dom";

function EventCard({ title, date, description, type }) {
  return (
    <div className="event-card">
      <span className="event-type">{type}</span>

      <h3>{title}</h3>

      <p className="event-date">📅 {date}</p>

      <p className="event-description">{description}</p>

      <Link to="/register" className="event-btn">
        Register →
      </Link>
    </div>
  );
}

export default EventCard;