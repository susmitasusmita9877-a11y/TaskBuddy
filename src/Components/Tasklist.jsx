export default function TaskList({ tasks, updateTask, deleteTask }) {
  const toggleComplete = (index) => {
    const updatedTask = { ...tasks[index], completed: !tasks[index].completed }
    updateTask(updatedTask, index)
  }

  if (tasks.length === 0) {
    return (
      <ul className="task-list">
        <li className="empty-state">
          <div className="empty-state-art" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 6h13M8 12h13M8 18h8M3 6h.01M3 12h.01M3 18h.01" />
            </svg>
          </div>
          <strong>A fresh start</strong>
          <span>Your task list is clear. Add a task above to get going.</span>
        </li>
      </ul>
    )
  }

  return (
    <ul className="task-list">
      {tasks.map((task, index) => {
        const priority = task.priority?.toLowerCase() || "medium"
        const category = task.category?.toLowerCase() || "general"

        return (
          <li
            key={`${task.text}-${index}`}
            className={`task-item priority-${priority}${task.completed ? " completed" : ""}`}
          >
            <div className="task-copy">
              <div className="task-title-row">
                {task.completed && (
                  <span className="completed-check" aria-label="Completed">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m3.5 8 3 3 6-6" />
                    </svg>
                  </span>
                )}
                <span className="task-title">{task.text}</span>
              </div>
              <div className="task-meta">
                <span className="badge priority-badge">{task.priority || "Medium"} priority</span>
                <span className={`badge category-badge category-${category}`}>{task.category || "General"}</span>
              </div>
            </div>

            <div className="task-actions">
              <button
                type="button"
                className="complete-button"
                onClick={() => toggleComplete(index)}
                aria-label={`${task.completed ? "Mark as pending" : "Complete"}: ${task.text}`}
              >
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {task.completed
                    ? <path d="M3 8h10" />
                    : <><circle cx="8" cy="8" r="5.75" /><path d="m5.5 8 1.7 1.7L10.8 6" /></>}
                </svg>
                {task.completed ? "Undo" : "Complete"}
              </button>
              <button
                type="button"
                className="delete-button"
                onClick={() => deleteTask(index)}
                aria-label={`Delete ${task.text}`}
              >
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 4.5h10M6 4.5V3h4v1.5m2 0-.6 8.5H4.6L4 4.5m2.5 2v4m3-4v4" />
                </svg>
                Delete
              </button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
