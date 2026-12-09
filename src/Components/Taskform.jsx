
import { useState } from 'react'

export default function TaskForm({ addTask }) {
    const [task, setTask] = useState('');
    const [priority, setPriority] = useState("Medium")
    const [category, setCategory] = useState("General")

    const handleSubmit = (e) => {
        e.preventDefault();
        const text = task.trim();
        if (!text) return;

        addTask({ text, priority, category, completed: false })
        setTask("");
        setPriority("Medium")
        setCategory("General")
    }

  return (
    <form onSubmit={handleSubmit} className="task-form">
        <div className="task-input-row">
            <label className="task-input-wrap">
              <span className="visually-hidden">Task description</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
              </svg>
              <input
                type="text"
                placeholder="What would you like to get done?"
                value={task}
                onChange={(e) => setTask(e.target.value)}
              />
            </label>
            <button type="submit" className="add-task-button">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M12 5v14M5 12h14" />
              </svg>
              Add task
            </button>
        </div>

        <div className="task-options">
            <label>
              <span className="visually-hidden">Priority</span>
              <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </label>
            <label>
              <span className="visually-hidden">Category</span>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="General">General</option>
                <option value="Work">Work</option>
                <option value="Personal">Personal</option>
                <option value="Study">Study</option>
              </select>
            </label>
        </div>
    </form>
  )
}