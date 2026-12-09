export default function ProgressTracker({ tasks }) {
  const completedTasks = tasks.filter((task) => task.completed).length
  const totalTasks = tasks.length
  const pendingTasks = totalTasks - completedTasks
  const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100)

  return (
    <section className="progress-tracker dashboard-card" aria-labelledby="progress-title">
      <div className="section-heading progress-heading">
        <div>
          <p className="section-kicker">YOUR MOMENTUM</p>
          <h2 id="progress-title">Progress overview</h2>
        </div>
        <p className="progress-percent">{progress}%</p>
      </div>

      <div className="stats-grid">
        <article className="stat-card stat-total">
          <span className="stat-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
            </svg>
          </span>
          <span><strong className="stat-value">{totalTasks}</strong><span className="stat-label">Total tasks</span></span>
        </article>
        <article className="stat-card stat-completed">
          <span className="stat-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="m5 12 4 4L19 6" />
              <circle cx="12" cy="12" r="10" />
            </svg>
          </span>
          <span><strong className="stat-value">{completedTasks}</strong><span className="stat-label">Completed</span></span>
        </article>
        <article className="stat-card stat-pending">
          <span className="stat-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
          </span>
          <span><strong className="stat-value">{pendingTasks}</strong><span className="stat-label">Pending</span></span>
        </article>
      </div>

      <div
        className="progress-bar"
        role="progressbar"
        aria-label="Task completion"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <div className="progress" style={{ width: `${progress}%` }} />
      </div>
      <div className="progress-caption">
        <span>{completedTasks} of {totalTasks} tasks complete</span>
        <span>{pendingTasks === 0 && totalTasks > 0 ? "All caught up!" : `${pendingTasks} remaining`}</span>
      </div>
    </section>
  )
}
