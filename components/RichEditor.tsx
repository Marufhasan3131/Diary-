
import React, { useRef, useEffect } from 'react';
import { Bold, Italic, List, Quote, Type } from 'lucide-react';

interface RichEditorProps {
  value: string;
  onChange: (html: string) => void;
}

const RichEditor: React.FC<RichEditorProps> = ({ value, onChange }) => {
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value;
    }
  }, []);

  const execCommand = (command: string) => {
    document.execCommand(command, false, undefined);
    editorRef.current?.focus();
  };

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white/50 rounded-2xl overflow-hidden border border-white/40 shadow-inner">
      <div className="flex gap-2 p-3 bg-white/40 border-b border-white/20">
        <button 
          onClick={() => execCommand('bold')}
          className="p-2 hover:bg-indigo-100 rounded-lg text-slate-700 transition-colors active:scale-95"
          title="Bold"
        >
          <Bold className="w-5 h-5" />
        </button>
        <button 
          onClick={() => execCommand('italic')}
          className="p-2 hover:bg-indigo-100 rounded-lg text-slate-700 transition-colors active:scale-95"
          title="Italic"
        >
          <Italic className="w-5 h-5" />
        </button>
        <div className="w-[1px] h-6 bg-slate-300 self-center" />
        <button 
          onClick={() => execCommand('insertUnorderedList')}
          className="p-2 hover:bg-indigo-100 rounded-lg text-slate-700 transition-colors active:scale-95"
          title="Bullet List"
        >
          <List className="w-5 h-5" />
        </button>
        <button 
          onClick={() => execCommand('formatBlock')}
          className="p-2 hover:bg-indigo-100 rounded-lg text-slate-700 transition-colors active:scale-95"
          title="Heading"
        >
          <Type className="w-5 h-5" />
        </button>
      </div>
      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        className="flex-1 p-6 focus:outline-none overflow-y-auto text-lg leading-relaxed text-slate-800 placeholder:text-slate-400 min-h-[300px]"
        style={{ scrollbarWidth: 'thin' }}
      />
    </div>
  );
};

export default RichEditor;
