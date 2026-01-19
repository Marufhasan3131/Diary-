
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import ListView from './views/ListView';
import EditorView from './views/EditorView';
import ProfileView from './views/ProfileView';
import LockScreen from './components/LockScreen';
import { AppState, DiaryEntry, UserProfile, ThemeType } from './types';

const INITIAL_PROFILE: UserProfile = {
  name: 'Lumina User',
  bio: 'Capturing moments, one day at a time.',
  avatar: 'https://picsum.photos/seed/lumina/200',
  pin: '1234',
  theme: 'lavender'
};

const THEMES: Record<ThemeType, string> = {
  mint: 'from-emerald-50 to-teal-100',
  lavender: 'from-purple-50 to-indigo-100',
  peach: 'from-orange-50 to-rose-100',
  sky: 'from-sky-50 to-blue-100'
};

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('lumina_diary_state');
    if (saved) {
      const parsed = JSON.parse(saved);
      return { ...parsed, isLocked: true };
    }
    return {
      isLocked: true,
      entries: [],
      profile: INITIAL_PROFILE
    };
  });

  useEffect(() => {
    localStorage.setItem('lumina_diary_state', JSON.stringify({
      ...state,
      isLocked: false // Don't save lock state as locked
    }));
  }, [state]);

  const unlock = (pin: string) => {
    if (pin === state.profile.pin) {
      setState(prev => ({ ...prev, isLocked: false }));
      return true;
    }
    return false;
  };

  const lockApp = () => {
    setState(prev => ({ ...prev, isLocked: true }));
  };

  const updateProfile = (profile: Partial<UserProfile>) => {
    setState(prev => ({ ...prev, profile: { ...prev.profile, ...profile } }));
  };

  const saveEntry = (entry: DiaryEntry) => {
    setState(prev => {
      const existing = prev.entries.findIndex(e => e.id === entry.id);
      const newEntries = [...prev.entries];
      if (existing >= 0) {
        newEntries[existing] = entry;
      } else {
        newEntries.unshift(entry);
      }
      return { ...prev, entries: newEntries };
    });
  };

  const deleteEntry = (id: string) => {
    setState(prev => ({
      ...prev,
      entries: prev.entries.filter(e => e.id !== id)
    }));
  };

  return (
    <div className={`min-h-screen w-full bg-gradient-to-br ${THEMES[state.profile.theme]} transition-colors duration-700`}>
      <AnimatePresence mode="wait">
        {state.isLocked ? (
          <motion.div
            key="lock"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50"
          >
            <LockScreen onUnlock={unlock} />
          </motion.div>
        ) : (
          <motion.div
            key="app"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="h-full"
          >
            <HashRouter>
              <Routes>
                <Route 
                  path="/" 
                  element={<ListView entries={state.entries} lockApp={lockApp} theme={state.profile.theme} profile={state.profile} />} 
                />
                <Route 
                  path="/edit/:id?" 
                  element={<EditorView onSave={saveEntry} entries={state.entries} onDelete={deleteEntry} />} 
                />
                <Route 
                  path="/profile" 
                  element={<ProfileView profile={state.profile} onUpdate={updateProfile} />} 
                />
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </HashRouter>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
