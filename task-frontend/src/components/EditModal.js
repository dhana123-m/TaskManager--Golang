import { useState, useEffect } from "react";

function EditModal({ task, onClose, onSave }) {

  const [form, setForm] = useState({
    title: "",
    assignedTo: "",
    priority: "Medium"
  });

  // ✅ Always run hook at top (NOT inside condition)
  useEffect(() => {
    if (task) {
      setForm(task);
    }
  }, [task]);

  // ✅ Safe return AFTER hooks
  if (!task) return null;

  const handleSave = () => {
    onSave(task.id, form);
    onClose();
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>Edit Task</h3>

        <input
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <input
          value={form.assignedTo}
          onChange={(e) =>
            setForm({ ...form, assignedTo: e.target.value })
          }
        />

        <select
          value={form.priority}
          onChange={(e) =>
            setForm({ ...form, priority: e.target.value })
          }
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <div className="modal-buttons">
          <button onClick={handleSave}>Save</button>
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default EditModal;  // ✅ MUST HAVE