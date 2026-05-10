import { useState } from "react";
import Header from "./Header";
import TaskCard from "./TaskCard";
import Footer from "./Footer";
import AddTaskForm from "./AddTaskForm";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Learn React", status: "In Progress" },
    { id: 2, title: "Build Portfolio", status: "Pending" },
    { id: 3, title: "Get Internship", status: "Not Started" }
  ]);

  const [filter, setFilter] = useState("All");

  // Add task function — same as Day 6
  function handleAddTask(newTask) {
    setTasks([...tasks, { id: Date.now(), ...newTask }]);
  }

  // Delete task function
  // Remove task from array where task.id matches the id passed in
  // Hint: use filter — tasks.filter(task => task.id !== id)
  function handleDelete(id) {
    setTasks(tasks.filter(task => task.id !== id))
  }

  // Filter tasks based on filter state
  // "All" — show all tasks
  // "Pending" — show tasks where status is not "Completed"  
  // "Completed" — show tasks where status is "Completed"
  // Hint: use a separate variable filteredTasks
  const filteredTasks = filter === "All"// replace this with actual filter logic
  ? tasks 
  : filter === "Pending"
  ? tasks.filter(task => task.status !== "Completed")
  :tasks.filter(task => task.status === "Completed"); 
  return (
    <div>
      <Header name="Soham Chhatbar" />

      {/* Task count */}
      <p>Total Tasks: {tasks.length}</p>

      {/* Filter buttons */}
      <button onClick={() => setFilter("All")}>All</button>
      <button onClick={() => setFilter("Pending")}>Pending</button>
      <button onClick={() => setFilter("Completed")}>Completed</button>

      {/* Add task form */}
      <AddTaskForm onAddTask={handleAddTask} />

      {/* Map over filteredTasks */}
      {filteredTasks.map(task => (
        <TaskCard
          key={task.id}
          title={task.title}
          status={task.status}
          onDelete={() => handleDelete(task.id)}
        />
      ))}

      <Footer />
    </div>
  );
}

export default App;