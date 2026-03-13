import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Plus, StickyNote, Filter, Ghost } from 'lucide-react';
import NoteCard from './components/NoteCard';
import NoteForm from './components/NoteForm';
import SearchBar from './components/SearchBar';

function App() {
  // Requirement: Use useState to manage the list of notes
  // Initialize from localStorage directly to avoid race conditions
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('sky-notes-v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse notes", e);
        return [];
      }
    }
    return [];
  });
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Requirement: Store notes in localStorage to persist data
  useEffect(() => {
    localStorage.setItem('sky-notes-v1', JSON.stringify(notes));
  }, [notes]);


  const handleAddClick = () => {
    setEditingNote({ title: '', content: '' });
    setIsFormOpen(true);
  };

  const handleEditClick = (note) => {
    setEditingNote(note);
    setIsFormOpen(true);
  };

  const handleSaveNote = (noteData) => {
    if (noteData.id) {
      // Update
      setNotes(notes.map(n => n.id === noteData.id ? { ...noteData, updatedAt: new Date().toISOString() } : n));
    } else {
      // Create
      const newNote = {
        ...noteData,
        id: uuidv4(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setNotes([newNote, ...notes]);
    }
    setIsFormOpen(false);
  };

  const handleDeleteNote = (id) => {
    if (window.confirm("Beneran mau dihapus?")) {
      setNotes(notes.filter(n => n.id !== id));
    }
  };

  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    n.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="min-h-screen px-4 py-12 md:px-12 max-w-7xl mx-auto flex flex-col">
      <header className="flex flex-col md:flex-row justify-between items-center gap-6 mb-16 animate-pop">
        <div className="flex flex-col gap-1 items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-accent-blue p-2 rounded-xl shadow-lg shadow-blue-500/20">
              <StickyNote className="text-white" size={28} />
            </div>
            <h1 className="text-5xl font-black text-display tracking-tighter">
              Aura<span className="text-accent-blue">Notes</span>
            </h1>
          </div>
          <p className="text-xs font-black uppercase tracking-[0.4em] opacity-40 ml-2">Preserve Your Brilliance</p>
        </div>

        <button 
          onClick={handleAddClick}
          className="btn-pop btn-primary px-8 py-4 text-lg shadow-xl shadow-blue-500/30"
        >
          <Plus size={24} />
          Create New Note
        </button>
      </header>

      <SearchBar onSearch={setSearchQuery} />

      <div className="flex-grow">
        {filteredNotes.length > 0 ? (
          <div className="note-grid">
            {filteredNotes.map(note => (
              <NoteCard 
                key={note.id} 
                note={note} 
                onDelete={handleDeleteNote}
                onEdit={handleEditClick}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 opacity-20 text-center animate-pop">
            <Ghost size={80} className="mb-6" />
            <h2 className="text-3xl font-black text-display uppercase italic tracking-tighter">
              {searchQuery ? "No matching vibes found" : "Your mind is currently a blank canvas"}
            </h2>
          </div>
        )}
      </div>

      {isFormOpen && (
        <NoteForm 
          currentNote={editingNote}
          onSave={handleSaveNote}
          onCancel={() => setIsFormOpen(false)}
        />
      )}

      <footer className="mt-20 pt-10 border-t border-black/5 text-center">
        <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-30">
          © 2026 AuraNotes Lab • Built for High Performers
        </p>
      </footer>
    </main>
  );
}

export default App;
