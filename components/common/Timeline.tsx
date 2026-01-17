import React, { useState } from 'react';
import InputField from './InputField';
import TextAreaField from './TextAreaField';
import Button from './Button';
import { EditIcon, TrashIcon, SaveIcon, PlusIcon } from '../icons/Icons';

export interface TimelineItem {
  id: number;
  time: string;
  description: string;
}

interface TimelineProps {
  items: TimelineItem[];
  onAddItem: (item: Omit<TimelineItem, 'id'>) => void;
  onUpdateItem: (item: TimelineItem) => void;
  onDeleteItem: (id: number) => void;
}

const Timeline: React.FC<TimelineProps> = ({ items, onAddItem, onUpdateItem, onDeleteItem }) => {
  const [newItem, setNewItem] = useState({ time: '', description: '' });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editedItem, setEditedItem] = useState<TimelineItem | null>(null);

  const handleAddItem = () => {
    if (newItem.time && newItem.description) {
      onAddItem(newItem);
      setNewItem({ time: '', description: '' });
    }
  };

  const handleEditClick = (item: TimelineItem) => {
    setEditingId(item.id);
    setEditedItem({ ...item });
  };

  const handleSaveClick = () => {
    if (editedItem) {
      onUpdateItem(editedItem);
      setEditingId(null);
      setEditedItem(null);
    }
  };
  
  const handleCancelEdit = () => {
    setEditingId(null);
    setEditedItem(null);
  }

  return (
    <div className="space-y-6">
      <div className="bg-brand-bg p-4 rounded-md border border-gray-700 space-y-3">
         <h4 className="font-semibold text-lg text-brand-text">Adicionar Novo Marco</h4>
        <div className="flex flex-col sm:flex-row gap-4 items-end">
          <InputField
            label="Período (Ex: Mês 1-3)"
            name="time"
            value={newItem.time}
            onChange={(e) => setNewItem({ ...newItem, time: e.target.value })}
            placeholder="Q1 2025"
          />
          <TextAreaField
            label="Descrição do Marco"
            name="description"
            value={newItem.description}
            onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
            placeholder="Lançamento do Single 1..."
            rows={1}
            className="flex-1"
          />
          <Button onClick={handleAddItem} className="w-full sm:w-auto">
             <PlusIcon /> Adicionar
          </Button>
        </div>
      </div>

      <div className="relative border-l-2 border-brand-accent/30 ml-4 mt-8 py-4">
        {items.map((item) => (
          <div key={item.id} className="mb-10 pl-8 relative">
            <div className="absolute left-[-9px] top-1 w-4 h-4 bg-brand-accent rounded-full border-4 border-brand-surface" aria-hidden="true"></div>
            {editingId === item.id && editedItem ? (
              <div className="bg-brand-bg p-4 rounded-lg border border-brand-accent space-y-3">
                 <InputField
                    label="Período"
                    name="editTime"
                    value={editedItem.time}
                    onChange={(e) => setEditedItem({ ...editedItem, time: e.target.value })}
                />
                <TextAreaField
                    label="Descrição"
                    name="editDescription"
                    value={editedItem.description}
                    onChange={(e) => setEditedItem({ ...editedItem, description: e.target.value })}
                />
                <div className="flex gap-2 justify-end">
                    <Button onClick={handleCancelEdit} variant="secondary" className="py-1 px-3">Cancelar</Button>
                    <Button onClick={handleSaveClick} className="py-1 px-3"><SaveIcon /> Salvar</Button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex justify-between items-start">
                    <div>
                        <p className="font-bold text-brand-accent text-lg">{item.time}</p>
                        <p className="text-brand-text mt-1">{item.description}</p>
                    </div>
                    <div className="flex gap-2 flex-shrink-0 ml-4">
                        <button onClick={() => handleEditClick(item)} className="p-2 rounded-full hover:bg-gray-700 transition-colors" aria-label="Editar item"><EditIcon /></button>
                        <button onClick={() => onDeleteItem(item.id)} className="p-2 rounded-full hover:bg-gray-700 text-red-400 transition-colors" aria-label="Deletar item"><TrashIcon /></button>
                    </div>
                </div>
              </div>
            )}
          </div>
        ))}
         {items.length === 0 && (
            <div className="pl-8 text-brand-muted">
                <p>Nenhum marco adicionado ainda. Comece a planejar o futuro visual do projeto!</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(Timeline);
