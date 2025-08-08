import React from 'react';
import { useDroppable } from '@dnd-kit/core';

function Column({ title, children, columnId }) {
  const { setNodeRef, isOver } = useDroppable({ id: columnId });
  return (
    <div
      className={`column${isOver ? ' column-over' : ''}`}
      data-column-id={columnId}
      ref={setNodeRef}
    >
      <h2>{title}</h2>
      <div className="column-tasks">{children}</div>
    </div>
  );
}

export default Column;
