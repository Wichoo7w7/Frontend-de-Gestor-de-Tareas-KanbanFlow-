import React from 'react';
import { useDraggable } from '@dnd-kit/core';

function TaskCard({ task, taskId }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({ id: taskId });
  return (
    <div
      className={`task-card${isDragging ? ' dragging' : ''}`}
      ref={setNodeRef}
      {...listeners}
      {...attributes}
    >
      <h4>{task.title}</h4>
      <p>{task.description}</p>
    </div>
  );
}

export default TaskCard;
