
import React from "react";
import { Link } from "react-router-dom";
import { useEvents } from "../context/EventContext";

function StudentDashboard() {

  const { events, registrations } = useEvents();

  return (
    <>
      <h1>Student Dashboard</h1>

      <div className="dashboard-cards">

        <div className="dash-card">
          <h2>{events.length}</h2>
          <p>Available Events</p>
          <Link to="/events">Explore Events</Link>
        </div>

        <div className="dash-card">
          <h2>{registrations.length}</h2>
          <p>Registrations on this browser</p>
          <Link to="/my-registrations">
            My Registrations
          </Link>
        </div>

      </div>

      <h2>Welcome to Campus Events!</h2>

      <p>
        Discover upcoming college events and
        participate in campus activities.
      </p>
    </>
  );
}

export default StudentDashboard;
