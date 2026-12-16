
import React from "react";
import { useParams, Link } from "react-router-dom";
import { useEvents } from "../context/EventContext";

function EventDetails() {

  const { id } = useParams();
  const { events } = useEvents();

  const event = events.find(
    item => item.id === id
  );

  if (!event) {
    return <h2>Event Not Found</h2>;
  }

  return (
    <div className="detail">

      <img
        src={event.image}
        alt={event.title}
        width="100%"
      />

      <h1>{event.title}</h1>

      <p><b>Category:</b> {event.category}</p>

      <p><b>Date:</b> {event.date}</p>

      <p><b>Time:</b> {event.time}</p>

      <p><b>Venue:</b> {event.venue}</p>

      <p><b>Available Seats:</b> {event.seats}</p>

      <p>{event.description}</p>

      <p>
        <b>Organizer:</b> {event.organizer}
      </p>

      <Link
        to={`/register/${event.id}`}
        className="btn"
      >
        Register Now
      </Link>

    </div>
  );
}

export default EventDetails;
