import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import TaskCard from './components/TaskCard';

const STORAGE_KEY = 'todo_app_tasks_v1';

export default function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setTasks(JSON.parse(raw));
    } catch (e) {
      console.error('load error', e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
      console.error('save error', e);
    }
  }, [tasks]);

  function addTask({ title, dueDate, priority }) {
    const newTask = {
      id: Date.now().toString(),
      title,
      dueDate,
      priority,
      progress: 0
    };
    setTasks(t => [newTask, ...t]);
  }

  function deleteTask(id) {
    setTasks(t => t.filter(x => x.id !== id));
  }

  function increaseProgress(id, amount = 10) {
    setTasks(t => t.map(x => x.id === id ? { ...x, progress: Math.min(100, x.progress + amount) } : x));
  }

  return (
    <div className="app">
      <div className="container">
        <Header />
        <TaskForm onAdd={addTask} />

        <div className="cards">
          {tasks.length === 0 && <div className="empty">No tasks yet ✨</div>}
          {tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={() => deleteTask(task.id)}
              onProgress={() => increaseProgress(task.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
