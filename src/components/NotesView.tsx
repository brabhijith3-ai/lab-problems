import React, { useState } from "react";
import { FileText, Save, Download, Trash, Edit3, PlusCircle } from "lucide-react";
import { SavedNote } from "../types";

interface NotesViewProps {
  notes: SavedNote[];
  onSaveNote: (note: SavedNote) => void;
  onDeleteNote: (id: string) => void;
}

export default function NotesView({ notes, onSaveNote, onDeleteNote }: NotesViewProps) {
  const [activeNoteId, setActiveNoteId] = useState<string | null>(notes[0]?.id || null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const activeNote = notes.find((n) => n.id === activeNoteId);

  const handleCreateNew = () => {
    setTitle("");
    setContent("");
    setActiveNoteId(null);
    setIsEditing(true);
  };

  const handleSave = () => {
    if (!title.trim() || !content.trim()) return;

    const newNote: SavedNote = {
      id: activeNoteId || Math.random().toString(36).substring(7),
      programId: "general",
      programName: "General Algorithms Note",
      title: title.trim(),
      content: content.trim(),
      timestamp: new Date().toLocaleDateString()
    };

    onSaveNote(newNote);
    setActiveNoteId(newNote.id);
    setIsEditing(false);
  };

  const handleEditNote = () => {
    if (!activeNote) return;
    setTitle(activeNote.title);
    setContent(activeNote.content);
    setIsEditing(true);
  };

  const handleDelete = (id: string) => {
    onDeleteNote(id);
    if (activeNoteId === id) {
      setActiveNoteId(notes[0]?.id || null);
      setIsEditing(false);
    }
  };

  // Export note to Markdown
  const handleExportMarkdown = (note: SavedNote) => {
    const mdContent = `# ${note.title}\n*Saved on: ${note.timestamp}*\n\n${note.content}`;
    const blob = new Blob([mdContent], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${note.title.toLowerCase().replace(/\s+/g, "_")}.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-zinc-950 text-zinc-100 font-sans">
      <div className="max-w-5xl mx-auto px-6 py-10 space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-white tracking-tight">Interactive Study Notes</h1>
            <p className="text-xs text-zinc-500">Record explanations, bookmark complexities, and write conceptual summaries during visual simulations.</p>
          </div>
          <button
            onClick={handleCreateNew}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-900 text-xs font-bold transition-all cursor-pointer shadow-lg shadow-neutral-100/5"
          >
            <PlusCircle className="w-4 h-4" />
            Create Note
          </button>
        </div>

        {/* Split interface */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Notes sidebar list (Col-4) */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-[10px] font-mono font-bold tracking-wider text-zinc-500 uppercase">My Folder Notes ({notes.length})</h3>
            <div className="space-y-2 max-h-[400px] overflow-y-auto scrollbar-thin">
              {notes.map((note) => (
                <div 
                  key={note.id}
                  onClick={() => {
                    setActiveNoteId(note.id);
                    setIsEditing(false);
                  }}
                  className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all duration-200 ${
                    activeNoteId === note.id 
                      ? "bg-zinc-900 border-white/5 text-white" 
                      : "bg-zinc-950 border-white/5 hover:bg-zinc-900/50 text-zinc-400"
                  }`}
                >
                  <div className="font-bold text-xs truncate">{note.title}</div>
                  <div className="flex justify-between items-center text-[10px] text-zinc-500 font-mono mt-2">
                    <span>{note.timestamp}</span>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(note.id);
                      }}
                      className="p-1 hover:text-red-400"
                    >
                      <Trash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
              {notes.length === 0 && (
                <div className="p-8 text-center bg-zinc-900/10 border border-white/5 border-dashed rounded-2xl text-xs text-zinc-500">
                  No notes saved yet. Write some study notes above!
                </div>
              )}
            </div>
          </div>

          {/* Active Note detailed view (Col-8) */}
          <div className="md:col-span-8">
            {isEditing ? (
              <div className="p-6 rounded-3xl bg-zinc-900/50 border border-white/5 space-y-4 shadow-xl">
                <div className="flex justify-between items-center pb-2.5 border-b border-white/5">
                  <span className="text-xs font-bold text-zinc-400 font-mono uppercase">Editing note space</span>
                  <button
                    onClick={handleSave}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 text-zinc-900 font-bold text-xs hover:bg-zinc-200 transition-all cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Save Note
                  </button>
                </div>

                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Enter study title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-sm text-zinc-200 outline-none focus:border-zinc-500 font-sans"
                  />
                  <textarea
                    placeholder="Write detailed explanations, variables mappings, algorithm insights here..."
                    rows={8}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-sm text-zinc-300 outline-none focus:border-zinc-500 font-sans resize-none leading-relaxed"
                  />
                </div>
              </div>
            ) : activeNote ? (
              <div className="p-6 rounded-3xl bg-zinc-900/50 border border-white/5 space-y-5 shadow-xl">
                <div className="flex justify-between items-center pb-3 border-b border-white/5">
                  <div className="font-mono text-[10px] text-zinc-500">SAVED ON {activeNote.timestamp}</div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleEditNote}
                      className="p-2 rounded-lg bg-zinc-950 text-zinc-400 hover:text-white border border-white/5 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleExportMarkdown(activeNote)}
                      className="p-2 rounded-lg bg-zinc-950 text-zinc-400 hover:text-white border border-white/5 cursor-pointer"
                      title="Export as Markdown"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <h2 className="text-lg font-bold font-sans text-white tracking-tight">{activeNote.title}</h2>
                  <p className="text-xs text-zinc-400 leading-relaxed font-normal whitespace-pre-wrap">
                    {activeNote.content}
                  </p>
                </div>
              </div>
            ) : (
              <div className="h-64 rounded-3xl border border-white/5 bg-zinc-900/10 border-dashed flex flex-col items-center justify-center text-center gap-3 p-8 text-zinc-500">
                <FileText className="w-10 h-10 text-zinc-700" />
                <span className="text-xs">No active note selected. Choose one from the folder menu or write a new one!</span>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
