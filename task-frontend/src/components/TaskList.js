function TaskList({ tasks, onDelete, onUpdate, onEdit }) {
  return (
    <div className="task-list">
      {tasks.map((task) => {

        // 🔥 Overdue Logic
        const isOverdue =
          task.dueDate &&
          new Date(task.dueDate) < new Date() &&
          task.status !== "completed";

        return (
          <div
            className={`task-card ${isOverdue ? "overdue" : ""}`}
            key={task.id}
          >
            <h3>{task.title}</h3>

            <p>Assignee: {task.assignedName || task.assigneeName ||"No user"}</p>

            <p>
              Priority:{" "}
              <span className={task.priority}>{task.priority}</span>
            </p>

            <p>Status: {task.status}</p>

            <p>Due: {task.dueDate || "No date"}</p>

            <div className="buttons">
              <button
                className="green"
                onClick={() =>
                  onUpdate(task.id, { ...task, status: "completed" })
                }
              >
                Complete
              </button>

              <button
                className="blue"
                onClick={() => onEdit(task)}
              >
                Edit
              </button>

              <button
                className="red"
                onClick={() => onDelete(task.id)}
              >
                Delete
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default TaskList;