import { useEffect, useState } from "react";
import { db } from "./firebase";
import { ref, onValue } from "firebase/database";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { auth } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

import Login from "./components/Login";

import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import Filters from "./components/Filters";
import TaskList from "./components/TaskList";
import EditModal from "./components/EditModal";
import Dashboard from "./components/Dashboard";

import {
  addTaskAPI,
  deleteTaskAPI,
  updateTaskAPI
} from "./services/taskService";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedTask, setSelectedTask] = useState(null);
  const [user, setUser] = useState(null); // ✅ NEW
  const userId = user ? user.uid : null;
  const projectId = "project1";  // ✅ Get User ID
  // 🔐 Track Login State 
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  // 🔥 Firebase Realtime Data
  useEffect(() => {
    if (!user) return; // ✅ Only load after login

    const taskRef = ref(db,`projects/${projectId}/tasks`);

    onValue(taskRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setTasks([]);
        return;
      }

      let list = [];
      for (let id in data) {
        list.push({ id, ...data[id] });
      }

      setTasks(list);
    });
  }, [user]);

  // 🔍 Filter + Search
  const filteredTasks = tasks.filter((task) =>
    (filter === "All" || task.status === filter) &&
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  // ➕ Add Task
  const addTask = async (task) => {
  try {
    await addTaskAPI({
      ...task,
      createdBy: userId,
      projectId
    });

    toast.success("Task Added ✅");
  } catch (error) {
    toast.error("Failed to add task ❌");
  }
};

  // ❌ Delete Task
  const deleteTask = async (id) => {
    try {
      await deleteTaskAPI(id);
      toast.error("Task Deleted ❌");
    } catch (error) {
      toast.error("Delete failed ❌");
    }
  };

  // ✏️ Update Task
  const updateTask = async (id, task) => {
    try {
      await updateTaskAPI(id, task);
      toast.info("Task Updated ✏️");
    } catch (error) {
      toast.error("Update failed ❌");
    }
  };

  // ✏️ Open Edit Modal
  const handleEdit = (task) => {
    setSelectedTask(task);
  };

  // 💾 Save Edit
  const handleSave = async (id, updatedTask) => {
    try {
      await updateTaskAPI(id, updatedTask);
      toast.info("Task Edited ✏️");
      setSelectedTask(null);
    } catch (error) {
      toast.error("Edit failed ❌");
    }
  };

  // 🔓 Logout
  const logout = () => {
    signOut(auth);
    toast.info("Logged out 👋");
  };

  // 🔐 SHOW LOGIN FIRST
  if (!user) {
    return <Login setUser={setUser} />;
  }

  return (
    <div>
      <ToastContainer position="top-right" autoClose={2000} />

      {/* 🔓 Logout Button */}
      <div style={{ textAlign: "right", padding: "10px" }}>
        <button onClick={logout}>Logout</button>
      </div>

      <Header />

      <TaskForm onAdd={addTask} />

      <Dashboard tasks={tasks} />

      <Filters setFilter={setFilter} setSearch={setSearch} />

      <TaskList
        tasks={filteredTasks}
        onDelete={deleteTask}
        onUpdate={updateTask}
        onEdit={handleEdit}
      />

      <EditModal
        task={selectedTask}
        onClose={() => setSelectedTask(null)}
        onSave={handleSave}
      />
    </div>
  );
}

export default App;