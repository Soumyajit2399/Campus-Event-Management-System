
import React from "react";
import { Link } from "react-router-dom";
import { useEvents } from "../context/EventContext";

function AdminDashboard() {

  const { events, registrations, deleteEvent } = useEvents();

  return (
    <>
      <h1>Admin Dashboard</h1>

      <div className="dashboard-cards">

        <div className="dash-card">
          <h2>{events.length}</h2>
          <p>Total Events</p>
        </div>

        <div className="dash-card">
          <h2>{registrations.length}</h2>
          <p>Total Registrations</p>
        </div>

      </div>

      <Link to="/admin/add" className="btn">
        Add New Event
      </Link>

      <h2>Manage Events</h2>

      <div className="admin-list">

        {events.map(event => (

          <div className="registration" key={event.id}>

            <div>
              <h3>{event.title}</h3>
              <p>{event.date}</p>
              <p>{event.category}</p>
            </div>

            <div className="admin-actions">

              <Link
                to={`/admin/edit/${event.id}`}
                className="btn"
              >
                Edit
              </Link>

              <button
                className="btn btn-danger"
                onClick={() => {
                  if (window.confirm("Delete this event?")) {
                    deleteEvent(event.id);
                  }
                }}
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>
    </>
  );
}

export default AdminDashboard;
