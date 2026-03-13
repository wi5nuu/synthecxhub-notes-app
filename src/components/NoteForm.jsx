import React, { useRef, useEffect } from 'react';
import { Plus, Save, X } from 'lucide-react';

const NoteForm = ({ currentNote, onSave, onCancel }) => {
  const titleRef = useRef(null);
  const contentRef = useRef(null);

  // Requirement: Use useRef for focusing on the input field
  useEffect(() => {
    if (titleRef.current) {
      titleRef.current.focus();
    }
  }, [currentNote]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const title = titleRef.current.value.trim();
    const content = contentRef.current.value.trim();

    if (!content) return;

    onSave({
      ...currentNote,
      title,
      content,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <form 
        onSubmit={handleSubmit}
        className="glass-pop w-full max-w-xl p-8 bg-white/95 flex flex-col gap-6"
      >
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-2xl font-black text-display uppercase tracking-tight">
            {currentNote.id ? 'Refine Note' : 'New Inspiration'}
          </h2>
          <button 
            type="button"
            onClick={onCancel}
            className="p-2 hover:bg-black/5 rounded-full text-text-muted"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-2">Topic</label>
          <input 
            ref={titleRef}
            type="text" 
            placeholder="What's this about?"
            defaultValue={currentNote.title}
            className="input-pop font-bold"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted ml-2">Content</label>
          <textarea 
            ref={contentRef}
            placeholder="Let your thoughts flow..."
            defaultValue={currentNote.content}
            className="input-pop min-h-[200px] resize-none"
            required
          />
        </div>

        <div className="flex gap-3 justify-end mt-4">
          <button 
            type="button"
            onClick={onCancel}
            className="btn-pop bg-black/5 text-text-main hover:bg-black/10"
          >
            Discard
          </button>
          <button 
            type="submit"
            className="btn-pop btn-primary"
          >
            {currentNote.id ? <Save size={18} /> : <Plus size={18} />}
            {currentNote.id ? 'Save Changes' : 'Draft Note'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default NoteForm;
