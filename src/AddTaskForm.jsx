import { useState } from "react";

function AddTaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("Pending");

  function handleSubmit(e) {
    e.preventDefault();

    // Don't submit if title is empty
    if (title.trim() === "") return;

    // Call onAddTask with an object { title, status }
    onAddTask({title, status});

    // Clear the form after submit
    setTitle("");
    setStatus("Pending");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task title"
      />
      {/* Dropdown for status */}
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Not Started">Not Started</option>
      </select>
      <button type="submit">Add Task</button>
    </form>
  );
}

export default AddTaskForm;