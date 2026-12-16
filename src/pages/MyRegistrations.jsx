
import React from "react";
import { useEvents } from "../context/EventContext";
import EmptyState from "../components/EmptyState";

function MyRegistrations() {

  const {
    registrations,
    events,
    cancelRegistration
  } = useEvents();

  return (
    <>
      <h1>My Registrations</h1>

      {registrations.length === 0 ? (
        <EmptyState message="No registrations found." />
      ) : (

        <div className="registration-list">

          {registrations.map(reg => {

            const event = events.find(
              item => item.id === reg.eventId
            );

            return (
              <div className="registration" key={reg.id}>

                <div>
                  <h3>{event?.title || "Event removed"}</h3>

                  <p>Name: {reg.name}</p>

                  <p>Email: {reg.email}</p>

                  <p>Student ID: {reg.studentId}</p>

                  <p>Date: {event?.date || "Unavailable"}</p>
                </div>

                <button
                  className="btn btn-danger"
                  onClick={() => cancelRegistration(reg.id)}
                >
                  Cancel Registration
                </button>

              </div>
            );
          })}

        </div>
      )}

    </>
  );
}

export default MyRegistrations;
