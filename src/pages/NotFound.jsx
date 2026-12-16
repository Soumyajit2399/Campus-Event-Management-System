
import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="empty">
      <h1>404</h1>
      <p>Sorry! Page Not Found.</p>
      <Link to="/">Go to Home</Link>
    </div>
  );
}

export default NotFound;
