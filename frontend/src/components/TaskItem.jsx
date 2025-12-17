export default function TaskItem({ task, onEdit, onDelete, onToggleComplete }) {
  const taskId = task.id || task._id;
  
  const handleToggle = () => {
    onToggleComplete(taskId, !task.completed);
  };

  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <div className="task-content">
        <div className="task-header">
          <h3 className="task-title">{task.title}</h3>
          <span className={`task-mode mode-${task.mode.toLowerCase()}`}>
            {task.mode}
          </span>
        </div>
        {task.notes && <p className="task-notes">{task.notes}</p>}
        <div className="task-meta">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={handleToggle}
            />
            <span>Mark as {task.completed ? "incomplete" : "complete"}</span>
          </label>
        </div>
      </div>
      <div className="task-actions">
        <button
          onClick={() => onEdit(task)}
          className="btn btn-edit"
          title="Edit task"
        >
          ✏️ Edit
        </button>
        <button
          onClick={() => onDelete(taskId)}
          className="btn btn-delete"
          title="Delete task"
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}

