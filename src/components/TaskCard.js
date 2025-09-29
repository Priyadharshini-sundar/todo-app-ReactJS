import React from 'react';

function formatDate(d) {
  if (!d) return '';
  try {
    const dt = new Date(d);
    if (isNaN(dt)) return d;
    return dt.toISOString().slice(0,10);
  } catch {
    return d;
  }
}

export default function TaskCard({ task, onDelete, onProgress }) {
  return (
    <div className="task-card">
      <div className="card-top">
        <div className="title">{task.title}</div>
        <div className="percent">{task.progress}%</div>
      </div>

      <div className="meta">
        <div>Due: <span className="muted">{formatDate(task.dueDate)}</span></div>
        <div>Priority: <span className="muted">{task.priority}</span></div>
      </div>

      <div className="progress-bar">
        <div className="progress" style={{ width: task.progress + '%' }} />
      </div>

      <div className="card-actions">
        <button className="btn progress" onClick={onProgress}>+ Progress</button>
        <button className="btn delete" onClick={onDelete}>Delete</button>
      </div>
    </div>
  );
}
