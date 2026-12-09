import { useState,useEffect } from 'react';
import './App.css'
import Taskform from './Components/Taskform'
import Tasklist from './Components/Tasklist'
import ProgressTracker from './Components/ProgressTracker'

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(()=>{
    localStorage.setItem("tasks",JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task)=>{
    setTasks([...tasks, task])
  }

  const updateTask = (updatedTask, index) => {
    const newTasks = [...tasks];
    newTasks[index] = updatedTask;
    setTasks(newTasks);
  }

  const deleteTask = (index) => {
    setTasks(tasks.filter((_ , i) => i !== index ))
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <div className="brand-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
            <path d="M9 3h6a2 2 0 0 1 2 2v2H7V5a2 2 0 0 1 2-2Z" />
            <path d="m8 13 2 2 5-5M8 18h8" />
          </svg>
        </div>
        <div className="brand-copy">
          <p className="brand-eyebrow">YOUR PERSONAL WORKSPACE</p>
          <h1>Task Buddy</h1>
        </div>
        <div className="workspace-pill"><span /> Your day, in focus</div>
      </header>
      <section className="welcome-panel" aria-labelledby="welcome-title">
        <div className="welcome-copy">
          <p className="section-kicker">A LITTLE MORE FOCUS, EVERY DAY</p>
          <h2 id="welcome-title">Organize your day,<br /><span>achieve your goals.</span></h2>
          <p>Your friendly space to turn plans into progress.</p>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            <rect x="11" y="13" width="42" height="40" rx="9" />
            <path d="M21 9v8m22-8v8M11 24h42M22 34l5 5 11-11" />
            <path d="m46 35 1.5 3.5L51 40l-3.5 1.5L46 45l-1.5-3.5L41 40l3.5-1.5L46 35Z" />
          </svg>
        </div>
      </section>

      <section className="task-entry dashboard-card" aria-labelledby="add-task-title">
        <div className="section-heading">
          <div>
            <p className="section-kicker">MAKE IT HAPPEN</p>
            <h2 id="add-task-title">Add a new task</h2>
          </div>
          <p>One step at a time</p>
        </div>
        <Taskform addTask={addTask} />
      </section>

      <section className="task-section" aria-labelledby="task-list-title">
        <div className="section-heading task-section-heading">
          <div>
            <h2 id="task-list-title">Your tasks</h2>
            <span className="task-count">{tasks.length}</span>
          </div>
          <p>Small steps add up to big things.</p>
        </div>
        <Tasklist tasks={tasks} updateTask={updateTask} deleteTask={deleteTask} />
      </section>

      <ProgressTracker tasks={tasks} />
    </main>
  )
}