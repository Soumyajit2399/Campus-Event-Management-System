
import React from "react";
import { Link } from "react-router-dom";
import { CalendarDays, MapPin } from "lucide-react";

function EventCard({ event }) {
  return (
    <div className="event-card">

      <img
        src={event.image}
        alt={event.title}
      />

      <div className="event-card-body">

        <span className="tag">
          {event.category}
        </span>

        <h3>{event.title}</h3>

        <p>
          <CalendarDays size={15} />
          {event.date} | {event.time}
        </p>

        <p>
          <MapPin size={15} />
          {event.venue}
        </p>

        <p>{event.description}</p>

        <Link
          to={`/events/${event.id}`}
          className="text-link"
        >
          View Details →
        </Link>

      </div>
    </div>
  );
}

export default EventCard;
