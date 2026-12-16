
import React, { useState } from "react";
import {
  useParams,
  useNavigate,
  Link
} from "react-router-dom";

import { useEvents } from "../context/EventContext";

function ManageEvent() {

  const { id } = useParams();
  const navigate = useNavigate();

  const { events, addEvent, updateEvent } = useEvents();

  const existingEvent = events.find(
    event => event.id === id
  );

  const [event, setEvent] = useState(() => ({
    title: existingEvent?.title || "",
    category: existingEvent?.category || "Technology",
    date: existingEvent?.date || "",
    time: existingEvent?.time || "10:00",
    venue: existingEvent?.venue || "",
    seats: existingEvent?.seats || 100,
    description: existingEvent?.description || "",
    image: existingEvent?.image || "",
    organizer: existingEvent?.organizer || ""
  }));

  if (id && !existingEvent) {
    return <h2>Event Not Found</h2>;
  }

  const handleChange = (e) => {
    setEvent({
      ...event,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (id) {
      updateEvent(id, event);
    } else {
      addEvent({
        ...event,
        seats: Number(event.seats)
      });
    }

    navigate("/admin");
  };

  return (
    <div className="form-wrap">

      <h1>{id ? "Edit Event" : "Add New Event"}</h1>

      <form onSubmit={handleSubmit}>

        <input
          name="title"
          placeholder="Event Title"
          value={event.title}
          onChange={handleChange}
          required
        />

        <select
          name="category"
          value={event.category}
          onChange={handleChange}
        >
          <option>Technology</option>
          <option>Cultural</option>
          <option>Workshop</option>
          <option>Sports</option>
          <option>Other</option>
        </select>

        <input
          type="date"
          name="date"
          value={event.date}
          onChange={handleChange}
          required
        />

        <input
          type="time"
          name="time"
          value={event.time}
          onChange={handleChange}
          required
        />

        <input
          name="venue"
          placeholder="Venue"
          value={event.venue}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          min="1"
          name="seats"
          placeholder="Available Seats"
          value={event.seats}
          onChange={handleChange}
          required
        />

        <input
          name="organizer"
          placeholder="Organizer"
          value={event.organizer}
          onChange={handleChange}
        />

        <input
          name="image"
          placeholder="Image URL"
          value={event.image}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Event Description"
          value={event.description}
          onChange={handleChange}
          required
        />

        <button className="btn" type="submit">
          {id ? "Update Event" : "Create Event"}
        </button>

        <Link to="/admin">Cancel</Link>

      </form>
    </div>
  );
}

export default ManageEvent;
