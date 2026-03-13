import React from 'react';
import { Trash2, Edit3, Calendar } from 'lucide-react';

const NoteCard = ({ note, onDelete, onEdit }) => {
  const formattedDate = new Date(note.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="glass-pop p-6 flex flex-col gap-4 animate-pop group h-full">
      <div className="flex justify-between items-start">
        <h3 className="text-xl font-bold tracking-tight text-display">{note.title || 'Untitled Note'}</h3>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={() => onEdit(note)}
            className="p-2 hover:bg-black/5 rounded-lg transition-colors text-blue-500"
            title="Edit note"
          >
            <Edit3 size={18} />
          </button>
          <button 
            onClick={() => onDelete(note.id)}
            className="p-2 hover:bg-black/5 rounded-lg transition-colors text-pink-500"
            title="Delete note"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
      
      <p className="text-text-muted leading-relaxed whitespace-pre-wrap flex-grow">
        {note.content}
      </p>

      <div className="flex items-center gap-2 mt-auto pt-4 border-t border-black/5">
        <Calendar size={14} className="text-text-muted" />
        <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">
          {formattedDate}
        </span>
      </div>
    </div>
  );
};

export default NoteCard;
