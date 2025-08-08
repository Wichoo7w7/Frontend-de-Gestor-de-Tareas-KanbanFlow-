
import React, { useState } from 'react';
import { DndContext, closestCenter } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import Column from './Column';
import TaskCard from './TaskCard';
import AddTaskModal from './AddTaskModal';
import { useKanban } from '../hooks/useKanban';

const initialData = [
  {
    id: 'todo',
    title: 'Por hacer',
    tasks: [
      { id: 't1', title: 'Tarea 1', description: 'Descripción de la tarea 1' },
      { id: 't2', title: 'Tarea 2', description: 'Descripción de la tarea 2' },
    ],
  },
  {
    id: 'doing',
    title: 'En progreso',
    tasks: [
      { id: 't3', title: 'Tarea 3', description: 'Descripción de la tarea 3' },
    ],
  },
  {
    id: 'done',
    title: 'Hecho',
    tasks: [],
  },
];

function Board() {
  const {
    columns,
    moveTask,
    addTask,
    removeTask,
    addColumn,
    removeColumn,
    renameColumn,
    editTask
  } = useKanban(initialData);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalColumn, setModalColumn] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editTaskData, setEditTaskData] = useState(null);
  const [newColTitle, setNewColTitle] = useState('');
  const [renamingCol, setRenamingCol] = useState(null);
  const [renameValue, setRenameValue] = useState('');

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;
    // Si se suelta sobre una columna vacía, over.id será el id de la columna
    // Si se suelta sobre una tarea, over.id será el id de la tarea
    moveTask(active.id, over.id);
  };

  const openAddTask = (columnId) => {
    setModalColumn(columnId);
    setModalOpen(true);
  };

  const handleAddTask = (task) => {
    if (modalColumn) {
      addTask(modalColumn, task);
    }
  };

  const openEditTask = (task) => {
    setEditTaskData(task);
    setEditModalOpen(true);
  };

  const handleEditTask = (newTask) => {
    if (editTaskData) {
      editTask(editTaskData.id, newTask);
    }
  };

  const handleAddColumn = (e) => {
    e.preventDefault();
    if (newColTitle.trim()) {
      addColumn(newColTitle.trim());
      setNewColTitle('');
    }
  };

  const handleRenameColumn = (columnId) => {
    setRenamingCol(columnId);
    const col = columns.find(c => c.id === columnId);
    setRenameValue(col ? col.title : '');
  };

  const handleRenameSubmit = (e, columnId) => {
    e.preventDefault();
    if (renameValue.trim()) {
      renameColumn(columnId, renameValue.trim());
      setRenamingCol(null);
    }
  };

  return (
    <>
      <form onSubmit={handleAddColumn} style={{ margin: '1rem 2rem 0 2rem', display: 'flex', gap: '1rem' }}>
        <input
          type="text"
          placeholder="Nueva columna"
          value={newColTitle}
          onChange={e => setNewColTitle(e.target.value)}
        />
        <button type="submit">+ Agregar columna</button>
      </form>
      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <div className="board">
          {columns.map((column) => (
            <Column key={column.id} title={column.title} columnId={column.id}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem', gap: '0.5rem' }}>
                <button onClick={() => openAddTask(column.id)}>
                  + Tarea
                </button>
                <button onClick={() => removeColumn(column.id)} title="Eliminar columna" style={{ color: '#b00', fontWeight: 'bold' }}>
                  ×
                </button>
                {renamingCol === column.id ? (
                  <form onSubmit={e => handleRenameSubmit(e, column.id)} style={{ display: 'inline' }}>
                    <input
                      type="text"
                      value={renameValue}
                      onChange={e => setRenameValue(e.target.value)}
                      autoFocus
                      style={{ width: '100px' }}
                    />
                    <button type="submit">Guardar</button>
                    <button type="button" onClick={() => setRenamingCol(null)}>Cancelar</button>
                  </form>
                ) : (
                  <button onClick={() => handleRenameColumn(column.id)} title="Renombrar columna">✎</button>
                )}
              </div>
              <SortableContext
                items={column.tasks.map((task) => task.id)}
                strategy={verticalListSortingStrategy}
              >
                {column.tasks.map((task) => (
                  <div key={task.id} style={{ position: 'relative' }}>
                    <TaskCard task={task} taskId={task.id} columnId={column.id} onEdit={() => openEditTask(task)} />
                    <button
                      onClick={() => removeTask(task.id)}
                      style={{
                        position: 'absolute',
                        top: 4,
                        right: 4,
                        background: 'transparent',
                        border: 'none',
                        color: '#b00',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        fontSize: '1.1rem',
                      }}
                      title="Eliminar tarea"
                    >
                      ×
                    </button>
                    <button
                      onClick={() => openEditTask(task)}
                      style={{
                        position: 'absolute',
                        top: 4,
                        right: 28,
                        background: 'transparent',
                        border: 'none',
                        color: '#0077cc',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        fontSize: '1.1rem',
                      }}
                      title="Editar tarea"
                    >
                      ✎
                    </button>
                  </div>
                ))}
              </SortableContext>
            </Column>
          ))}
        </div>
      </DndContext>
      <AddTaskModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={handleAddTask}
      />
      <AddTaskModal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        onAdd={handleEditTask}
        initialTask={editTaskData}
        isEdit
      />
    </>
  );
}

export default Board;
