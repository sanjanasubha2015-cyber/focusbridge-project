import { useEffect, useState } from "react";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
import { taskAPI } from "./utils/api";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [filterMode, setFilterMode] = useState("All"); // All, Support, Manage

  // Fetch all tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await taskAPI.getAll();
      setTasks(data);
    } catch (err) {
      console.error("Fetch error:", err);
      setError(err.message || "Failed to load tasks. Make sure the backend server is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Create new task
  const handleCreate = async (taskData) => {
    try {
      setSubmitting(true);
      setError("");
      await taskAPI.create(taskData);
      setShowForm(false);
      await fetchTasks(); // Refresh the list
    } catch (err) {
      setError(err.message || "Failed to create task");
    } finally {
      setSubmitting(false);
    }
  };

  // Update existing task
  const handleUpdate = async (taskData) => {
    try {
      setSubmitting(true);
      setError("");
      const taskId = editingTask.id || editingTask._id;
      await taskAPI.update(taskId, taskData);
      setEditingTask(null);
      setShowForm(false);
      await fetchTasks(); // Refresh the list
    } catch (err) {
      setError(err.message || "Failed to update task");
    } finally {
      setSubmitting(false);
    }
  };

  // Delete task
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }
    try {
      setError("");
      await taskAPI.delete(id);
      await fetchTasks(); // Refresh the list
    } catch (err) {
      setError(err.message || "Failed to delete task");
    }
  };

  // Toggle task completion
  const handleToggleComplete = async (id, completed) => {
    try {
      setError("");
      await taskAPI.update(id, { completed });
      await fetchTasks(); // Refresh the list
    } catch (err) {
      setError(err.message || "Failed to update task");
    }
  };

  // Edit task
  const handleEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  // Cancel form
  const handleCancel = () => {
    setShowForm(false);
    setEditingTask(null);
    setError("");
  };

  // Submit form (create or update)
  const handleSubmit = (taskData) => {
    if (editingTask) {
      handleUpdate(taskData);
    } else {
      handleCreate(taskData);
    }
  };

  // Filter tasks based on selected mode
  const filteredTasks = filterMode === "All" 
    ? tasks 
    : tasks.filter(task => task.mode === filterMode);

  return (
    <div className="app">
      <header className="app-header">
        <h1>🌸 FocusBridge Tasks 💗💗</h1>
        <p className="subtitle">✨ Task Management System ✨</p>
      </header>

      <main className="app-main">
        {error && (
          <div className="error-alert">
            <span className="error-icon">⚠️</span>
            <span>{error}</span>
            <button onClick={() => setError("")} className="close-btn">×</button>
          </div>
        )}

        {!showForm ? (
          <>
            <div className="actions-bar">
              <button
                onClick={() => setShowForm(true)}
                className="btn btn-primary btn-large"
              >
                ➕ Create New Task
              </button>
              <button
                onClick={fetchTasks}
                className="btn btn-secondary"
                disabled={loading}
              >
                {loading ? "Refreshing..." : "🔄 Refresh"}
              </button>
            </div>

            <div className="filter-controls">
              <label htmlFor="mode-filter">Filter by Mode:</label>
              <select
                id="mode-filter"
                value={filterMode}
                onChange={(e) => setFilterMode(e.target.value)}
                className="mode-filter"
              >
                <option value="All">All Tasks</option>
                <option value="Support">Support Mode</option>
                <option value="Manage">Manage Mode</option>
              </select>
            </div>

            <TaskList
              tasks={filteredTasks}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onToggleComplete={handleToggleComplete}
              loading={loading}
            />
          </>
        ) : (
          <div className="form-container">
            <h2>{editingTask ? "Edit Task" : "Create New Task"}</h2>
            <TaskForm
              task={editingTask}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              isEditing={!!editingTask}
            />
            {submitting && (
              <div className="submitting-overlay">
                <p>Processing...</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
