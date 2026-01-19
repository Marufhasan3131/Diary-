
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Save, Trash2, Palette, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { DiaryEntry } from '../types';
import RichEditor from '../components/RichEditor';
import DrawingCanvas from '../components/DrawingCanvas';

interface EditorViewProps {
  onSave: (entry: DiaryEntry) => void;
  onDelete: (id: string) => void;
  entries: DiaryEntry[];
}

const EditorView: React.FC<EditorViewProps> = ({ onSave, onDelete, entries }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showDrawing, setShowDrawing] = useState(false);
  
  const [entry, setEntry] = useState<DiaryEntry>(() => {
    if (id) {
      const existing = entries.find(e => e.id === id);
      if (existing) return existing;
    }
    return {
      id: Math.random().toString(36).substr(2, 9),
      title: '',
      content: '',
      timestamp: Date.now(),
      tags: []
    };
  });

  const handleSave = () => {
    if (!entry.title && !entry.content) return;
    onSave(entry);
    navigate('/');
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this memory?')) {
      onDelete(entry.id);
      navigate('/');
    }
  };

  const updateEntry = (updates: Partial<DiaryEntry>) => {
    setEntry(prev => ({ ...prev, ...updates }));
  };

  return (
    <div className="flex flex-col h-screen max-w-2xl mx-auto px-4 py-6">
      <header className="flex justify-between items-center mb-6">
        <button 
          onClick={() => navigate('/')}
          className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white/40 transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-slate-700" />
        </button>
        <div className="flex gap-2">
          {id && (
            <button 
              onClick={handleDelete}
              className="w-10 h-10 glass rounded-full flex items-center justify-center text-rose-500 hover:bg-rose-50 transition-colors"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          )}
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
          >
            <Save className="w-4 h-4" /> Save
          </button>
        </div>
      </header>

      <div className="space-y-4 flex-1 flex flex-col min-h-0">
        <div className="glass px-6 py-2 rounded-2xl flex items-center">
          <input
            type="text"
            placeholder="Give it a title..."
            value={entry.title}
            onChange={(e) => updateEntry({ title: e.target.value })}
            className="w-full bg-transparent py-4 text-2xl font-bold text-slate-800 placeholder:text-slate-300 focus:outline-none"
          />
        </div>

        <div className="flex-1 min-h-0 flex flex-col gap-4">
          <div className="flex-1 relative">
             <RichEditor 
               value={entry.content} 
               onChange={(html) => updateEntry({ content: html })} 
             />
          </div>

          <AnimatePresence>
            {entry.drawing && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative h-48 rounded-2xl overflow-hidden glass group cursor-pointer"
                onClick={() => setShowDrawing(true)}
              >
                <img src={entry.drawing} alt="Sketch" className="w-full h-full object-contain bg-white" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                   <p className="text-white font-medium">Edit Sketch</p>
                </div>
                <button 
                   onClick={(e) => { e.stopPropagation(); updateEntry({ drawing: undefined }); }}
                   className="absolute top-2 right-2 w-8 h-8 bg-black/40 text-white rounded-full flex items-center justify-center hover:bg-rose-500 transition-colors"
                >
                   <Trash2 className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="py-4 flex justify-between items-center">
          <p className="text-sm text-slate-500 font-medium italic">
            {new Intl.DateTimeFormat('en-US', { dateStyle: 'full', timeStyle: 'short' }).format(entry.timestamp)}
          </p>
          <div className="flex gap-3">
             <button 
               onClick={() => setShowDrawing(true)}
               className="flex items-center gap-2 px-4 py-2 glass rounded-xl text-slate-700 font-medium hover:bg-white/40 transition-colors"
             >
                <Palette className="w-4 h-4 text-indigo-500" />
                {entry.drawing ? 'Redraw' : 'Add Sketch'}
             </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showDrawing && (
          <DrawingCanvas 
            initialDrawing={entry.drawing}
            onSave={(data) => updateEntry({ drawing: data })}
            onClose={() => setShowDrawing(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default EditorView;
