
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventContext";

function Register() {

  const { id } = useParams();
  const navigate = useNavigate();

  const { events, registrations, registerStudent } = useEvents();

  const event = events.find(item => item.id === id);

  const [student, setStudent] = useState({
    name: "",
    email: "",
    studentId: "",
    department: ""
  });

  const [error, setError] = useState("");

  if (!event) return <h2>Event Not Found</h2>;

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const count = registrations.filter(
      reg => reg.eventId === id
    ).length;

    if (count >= event.seats) {
      setError("All seats are booked.");
      return;
    }

    const success = registerStudent(id, student);

    if (!success) {
      setError("Email already registered!");
      return;
    }

    navigate("/my-registrations");
  };

  return (
    <div className="form-wrap">

      <h1>Student Registration</h1>

      <h3>{event.title}</h3>

      <form onSubmit={handleSubmit}>

        <input
          name="name"
          placeholder="Full Name"
          value={student.name}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email Address"
          value={student.email}
          onChange={handleChange}
          required
        />

        <input
          name="studentId"
          placeholder="Student ID"
          value={student.studentId}
          onChange={handleChange}
          required
        />

        <input
          name="department"
          placeholder="Department"
          value={student.department}
          onChange={handleChange}
          required
        />

        {error && <p className="error">{error}</p>}

        <button type="submit" className="btn">
          Submit Registration
        </button>

      </form>
    </div>
  );
}

export default Register;
