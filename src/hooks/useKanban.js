import { useState } from 'react';

export function useKanban(initialData) {
  const [columns, setColumns] = useState(initialData);

  // Mover tarea entre columnas o dentro de la misma columna
  const moveTask = (taskId, overId) => {
    let fromColIdx, toColIdx, taskIdx, overTaskIdx;
    let taskToMove;
    // Buscar la columna y la tarea origen
    columns.forEach((col, cIdx) => {
      const idx = col.tasks.findIndex((t) => t.id === taskId);
      if (idx !== -1) {
        fromColIdx = cIdx;
        taskIdx = idx;
        taskToMove = col.tasks[idx];
      }
    });
    // Buscar si overId es una tarea o una columna
    let isOverColumn = false;
    columns.forEach((col, cIdx) => {
      if (col.id === overId) {
        toColIdx = cIdx;
        isOverColumn = true;
      }
      const idx = col.tasks.findIndex((t) => t.id === overId);
      if (idx !== -1) {
        toColIdx = cIdx;
        overTaskIdx = idx;
      }
    });
    if (taskToMove && fromColIdx !== undefined && toColIdx !== undefined) {
      setColumns((prev) => {
        const newCols = prev.map((col) => ({ ...col, tasks: [...col.tasks] }));
        // Quitar tarea de origen
        newCols[fromColIdx].tasks.splice(taskIdx, 1);
        // Insertar en destino
        if (isOverColumn) {
          // Si se suelta sobre una columna vacía, agregar al final
          newCols[toColIdx].tasks.push(taskToMove);
        } else {
          // Si se suelta sobre una tarea, insertar antes de esa tarea
          newCols[toColIdx].tasks.splice(overTaskIdx, 0, taskToMove);
        }
        return newCols;
      });
    }
  };

  // Agregar tarea a una columna
  const addTask = (columnId, task) => {
    setColumns((prev) => prev.map((col) =>
      col.id === columnId
        ? { ...col, tasks: [...col.tasks, { ...task, id: `t${Date.now()}` }] }
        : col
    ));
  };

  // Eliminar tarea por id
  const removeTask = (taskId) => {
    setColumns((prev) => prev.map((col) =>
      ({ ...col, tasks: col.tasks.filter((t) => t.id !== taskId) })
    ));
  };

  // Agregar columna
  const addColumn = (title) => {
    setColumns((prev) => [
      ...prev,
      { id: `col${Date.now()}`, title, tasks: [] }
    ]);
  };

  // Eliminar columna
  const removeColumn = (columnId) => {
    setColumns((prev) => prev.filter((col) => col.id !== columnId));
  };

  // Renombrar columna
  const renameColumn = (columnId, newTitle) => {
    setColumns((prev) => prev.map((col) =>
      col.id === columnId ? { ...col, title: newTitle } : col
    ));
  };

  // Editar tarea
  const editTask = (taskId, newTask) => {
    setColumns((prev) => prev.map((col) => ({
      ...col,
      tasks: col.tasks.map((t) => t.id === taskId ? { ...t, ...newTask } : t)
    })));
  };

  return {
    columns,
    setColumns,
    moveTask,
    addTask,
    removeTask,
    addColumn,
    removeColumn,
    renameColumn,
    editTask
  };
}
