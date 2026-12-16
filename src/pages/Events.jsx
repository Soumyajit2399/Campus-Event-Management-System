
import React, { useState } from "react";
import { useEvents } from "../context/EventContext";
import EventCard from "../components/EventCard";
import EmptyState from "../components/EmptyState";

function Events() {

  const { events } = useEvents();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Technology",
    "Cultural",
    "Workshop",
    "Sports"
  ];

  const filteredEvents = events.filter(event => {

    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || event.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <h1>All Campus Events</h1>

      <input
        type="text"
        placeholder="Search events..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <select
        value={category}
        onChange={e => setCategory(e.target.value)}
      >
        {categories.map(item => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <div className="event-grid">

        {filteredEvents.length > 0 ? (
          filteredEvents.map(event => (
            <EventCard
              key={event.id}
              event={event}
            />
          ))
        ) : (
          <EmptyState message="No events found." />
        )}

      </div>
    </>
  );
}

export default Events;
