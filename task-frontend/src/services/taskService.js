const BASE_URL = "https://task-manager-backend-1-bkn0.onrender.com/tasks";

// ➕ Add Task
export const addTaskAPI = async (task) => {
  try {
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(task)
    });

    if (!res.ok) throw new Error("Failed to add task");

    return await res.text();

  } catch (error) {
    throw error;
  }
};

// ❌ Delete Task
export const deleteTaskAPI = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "DELETE"
    });

    if (!res.ok) throw new Error("Failed to delete task");

    return await res.text();

  } catch (error) {
    throw error;
  }
};

// ✏️ Update Task
export const updateTaskAPI = async (id, task) => {
  try {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(task)
    });

    if (!res.ok) throw new Error("Failed to update task");

    return await res.text();

  } catch (error) {
    throw error;
  }
};