
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Plus, User, Lock, Calendar, Trash2, ArrowRight } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { DiaryEntry, UserProfile, ThemeType } from '../types';

interface ListViewProps {
  entries: DiaryEntry[];
  lockApp: () => void;
  theme: ThemeType;
  profile: UserProfile;
}

const ListView: React.FC<ListViewProps> = ({ entries, lockApp, profile }) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const filteredEntries = useMemo(() => {
    return entries.filter(e => 
      e.title.toLowerCase().includes(search.toLowerCase()) || 
      e.content.toLowerCase().includes(search.toLowerCase())
    );
  }, [entries, search]);

  const formatDate = (ts: number) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(new Date(ts));
  };

  return (
    <div className="max-w-xl mx-auto px-6 py-10 relative h-screen overflow-y-auto flex flex-col no-scrollbar">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Diary</h1>
          <p className="text-slate-500 font-medium">Hello, {profile.name.split(' ')[0]} 👋</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={lockApp}
            className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white/40 transition-colors"
          >
            <Lock className="w-5 h-5 text-slate-600" />
          </button>
          <button 
            onClick={() => navigate('/profile')}
            className="w-10 h-10 glass rounded-full overflow-hidden border border-white/60"
          >
            <img src={profile.avatar} alt="Avatar" className="w-full h-full object-cover" />
          </button>
        </div>
      </header>

      <div className="relative mb-10">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="text"
          placeholder="Search memories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full glass py-4 pl-12 pr-6 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-300 text-slate-700 placeholder:text-slate-400"
        />
      </div>

      <div className="flex-1 space-y-4 pb-24">
        {filteredEntries.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-md">
              <Calendar className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-500">No entries found. Start writing today!</p>
          </div>
        ) : (
          filteredEntries.map((entry, idx) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <GlassCard 
                onClick={() => navigate(`/edit/${entry.id}`)}
                className="group relative cursor-pointer active:scale-95"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                       <span className="text-xs font-bold text-indigo-500/60 uppercase tracking-widest">{formatDate(entry.timestamp)}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">{entry.title || 'Untitled Entry'}</h3>
                    <div 
                      className="text-slate-600 text-sm line-clamp-2"
                      dangerouslySetInnerHTML={{ __html: entry.content }}
                    />
                    {entry.drawing && (
                       <div className="mt-3 w-16 h-16 rounded-lg overflow-hidden border border-white/40 shadow-sm opacity-80">
                         <img src={entry.drawing} alt="Sketch" className="w-full h-full object-cover" />
                       </div>
                    )}
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight className="w-5 h-5 text-indigo-400" />
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))
        )}
      </div>

      <button 
        onClick={() => navigate('/edit')}
        className="fixed bottom-10 right-1/2 translate-x-1/2 md:right-10 md:translate-x-0 w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-2xl shadow-indigo-400 hover:scale-110 active:scale-90 transition-all z-20 group"
      >
        <Plus className="w-8 h-8 group-hover:rotate-90 transition-transform" />
      </button>
    </div>
  );
};

export default ListView;
