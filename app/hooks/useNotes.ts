import { useState } from 'react';
import { Note, CreateNote } from '../types';

export const useNotes = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const addNote = (noteData: CreateNote) => {
    const newNote: Note = {
      ...noteData,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    setNotes(prev => [newNote, ...prev]);
  };

  const deleteNote = (id: string) => {
    setNotes(prev => prev.filter(note => note.id !== id));
  };

  const filteredNotes = selectedTag
    ? notes.filter(note => note.tags.includes(selectedTag))
    : notes;

  const getAllTags = () => {
    const tags = notes.flatMap(note => note.tags);
    return Array.from(new Set(tags));
  };

  return {
    notes: filteredNotes,
    addNote,
    deleteNote,
    selectedTag,
    setSelectedTag,
    getAllTags,
  };
};