import React, { useState, useEffect } from 'react';

function AddTaskModal({ isOpen, onClose, onAdd, initialTask, isEdit }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (isEdit && initialTask) {
      setTitle(initialTask.title || '');
      setDescription(initialTask.description || '');
    } else if (isOpen) {
      setTitle('');
      setDescription('');
    }
  }, [isOpen, isEdit, initialTask]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd({ title, description });
      setTitle('');
      setDescription('');
      onClose();
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <form onSubmit={handleSubmit}>
          <h3>{isEdit ? 'Editar tarea' : 'Nueva tarea'}</h3>
          <input
            type="text"
            placeholder="Título"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
            autoFocus
          />
          <textarea
            placeholder="Descripción"
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button type="submit">{isEdit ? 'Guardar' : 'Agregar'}</button>
            <button type="button" onClick={onClose}>Cancelar</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddTaskModal;
