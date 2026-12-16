
import React, {
  createContext,
  useContext,
  useState,
  useEffect
} from "react";

import { initialEvents } from "../data/initialEvents";

const EventContext = createContext();

export function EventProvider({ children }) {

  const [events, setEvents] = useState(() => {
    return JSON.parse(localStorage.getItem("events")) || initialEvents;
  });

  const [registrations, setRegistrations] = useState(() => {
    return JSON.parse(localStorage.getItem("registrations")) || [];
  });

  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem("registrations", JSON.stringify(registrations));
  }, [registrations]);

  // Add Event
  const addEvent = (event) => {
    setEvents(prev => [
      ...prev,
      { ...event, id: Date.now().toString() }
    ]);
  };

  // Update Event
  const updateEvent = (id, updatedEvent) => {
    setEvents(prev =>
      prev.map(event =>
        event.id === id
          ? { ...updatedEvent, id }
          : event
      )
    );
  };

  // Delete Event
  const deleteEvent = (id) => {
    setEvents(prev =>
      prev.filter(event => event.id !== id)
    );

    setRegistrations(prev =>
      prev.filter(reg => reg.eventId !== id)
    );
  };

  // Student Registration
  const registerStudent = (eventId, student) => {

    const alreadyRegistered = registrations.some(
      reg =>
        reg.eventId === eventId &&
        reg.email.toLowerCase() === student.email.toLowerCase()
    );

    if (alreadyRegistered) {
      return false;
    }

    setRegistrations(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        eventId,
        ...student
      }
    ]);

    return true;
  };

  // Cancel Registration
  const cancelRegistration = (id) => {
    setRegistrations(prev =>
      prev.filter(reg => reg.id !== id)
    );
  };

  return (
    <EventContext.Provider
      value={{
        events,
        registrations,
        addEvent,
        updateEvent,
        deleteEvent,
        registerStudent,
        cancelRegistration
      }}
    >
      {children}
    </EventContext.Provider>
  );
}

export function useEvents() {
  return useContext(EventContext);
}
