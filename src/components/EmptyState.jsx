
import React from "react";

function EmptyState({ message }) {
  return (
    <div className="empty">
      {message || "No data available."}
    </div>
  );
}

export default EmptyState;
