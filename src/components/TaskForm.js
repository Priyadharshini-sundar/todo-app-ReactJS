import React, { useState } from 'react';

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('Medium');

  function submit(e) {
    e.preventDefault();
    if (title.trim() === '') return;
    onAdd({ title: title.trim(), dueDate, priority });
    setTitle('');
    setDueDate('');
    setPriority('Medium');
  }

  return (
    <form className="task-form" onSubmit={submit}>
      <input
        className="input title"
        placeholder="Task name"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <input
        className="input date"
        type="date"
        value={dueDate}
        onChange={e => setDueDate(e.target.value)}
        aria-label="Due date"
      />

      <select
        className="input priority"
        value={priority}
        onChange={e => setPriority(e.target.value)}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button className="btn add" type="submit">Add Task</button>
    </form>
  );
}
