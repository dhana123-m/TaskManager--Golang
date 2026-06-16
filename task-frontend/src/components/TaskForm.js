import { useState } from "react";

function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [assignee, setAssignee] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState(""); // ✅ FIX // ✅ NEW
  const handleSubmit = () => {
    if (!title) return;

    onAdd({
      title,
      assignedTo: assignee || "No user",
      assigneeName: assignee || "No user", // ✅ NEW
      priority,
      dueDate, // ✅ include this
      status: "todo"
    });

    setTitle("");
    setAssignee("");
    setDueDate(""); // reset
  };

  return (
    <div className="controls">
      <input
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Assignee (name or email)"
        value={assignee}
        onChange={(e) => setAssignee(e.target.value)}
      />

      <select onChange={(e) => setPriority(e.target.value)}>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      {/* ✅ NEW FIELD */}
      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <button onClick={handleSubmit}>Add Task</button>
    </div>
  );
}

export default TaskForm;