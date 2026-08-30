import EventCard from "../components/EventCard";

function Events() {
  const events = [
    {
      id: 1,
      title: "Web Development Workshop",
      date: "25 August 2026",
      type: "Workshop",
      description:
        "Learn modern web development and build your first web application.",
    },

    {
      id: 2,
      title: "AI & Generative AI Workshop",
      date: "28 August 2026",
      type: "AI",
      description:
        "Explore Artificial Intelligence and Generative AI through practical examples.",
    },

    {
      id: 3,
      title: "Hackathon 2026",
      date: "5 September 2026",
      type: "Hackathon",
      description:
        "Work with a team and build solutions for real-world problems.",
    },

    {
      id: 4,
      title:"Ideathon ",
      date:  "10 September 2026",
      type: "Ideathon",
      description:"A collaborative event where innovative ideas are born and shaped into impactful solutions.",


    },
    {

      id: 5,
      title: "workshop",
      date: "22 august 2026",
      type: "offile",
      description: "about geneerative workshop",
    },
  ];

  return (
    <main className="page">
      <section className="events-section">
        <div className="section-heading">
          <p className="tag">WHAT'S HAPPENING</p>

          <h1>Upcoming Events</h1>

          <p>
            Explore our upcoming technical events and register for
            the ones you're interested in.
          </p>
        </div>

        <div className="events-grid">
          {events.map((event) => (
            <EventCard
              key={event.id}
              title={event.title}
              date={event.date}
              type={event.type}
              description={event.description}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Events;