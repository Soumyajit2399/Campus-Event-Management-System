
import React from "react";
import { Link, NavLink } from "react-router-dom";
import { CalendarDays } from "lucide-react";

function Layout({ children }) {
  return (
    <>
      <header className="navbar">

        <Link to="/" className="brand">
          <CalendarDays />
          CampusEvents
        </Link>

        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/events">Events</NavLink>
          <NavLink to="/dashboard">Student</NavLink>
          <NavLink to="/my-registrations">
            My Registrations
          </NavLink>
          <NavLink to="/admin">Admin</NavLink>
        </nav>

      </header>

      <main className="container">
        {children}
      </main>

      <footer>
        © 2026 CampusEvents | College Event Management System
      </footer>
    </>
  );
}

export default Layout;
