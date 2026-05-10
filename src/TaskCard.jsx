import { useState } from "react";

function TaskCard({ title, status, onDelete }) {
  const [done, setDone] = useState(false);

  return (
    <div className="card">
      <h2 style={{ textDecoration: done ? "line-through" : "none" }}>
        {title}
      </h2>
      <p>Status: {done ? "Completed" : status}</p>
      <button onClick={() => setDone(!done)}>
        {done ? "Mark Undone" : "Mark Done"}
      </button>
      {/* Add delete button that calls onDelete */}
      <button onClick={onDelete}>Delete</button>
    </div>
  );
}

export default TaskCard;