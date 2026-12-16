
import React from "react";
import { Link } from "react-router-dom";
import { useEvents } from "../context/EventContext";
import EventCard from "../components/EventCard";

function Home() {
  const { events } = useEvents();

  return (
    <>
      <section className="hero">

        <div>
          <h1>
            Discover What's
            <br />
            Happening on Campus
          </h1>

          <p>
            Find college events, register online
            and enjoy your campus life.
          </p>

          <Link to="/events" className="btn">
            Explore Events
          </Link>
        </div>

      </section>

      <section>
        <h2>Featured Events</h2>

        <div className="event-grid">
          {events.slice(0, 3).map(event => (
            <EventCard
              key={event.id}
              event={event}
            />
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;
