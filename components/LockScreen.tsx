
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Delete, Fingerprint } from 'lucide-react';

interface LockScreenProps {
  onUnlock: (pin: string) => boolean;
}

const LockScreen: React.FC<LockScreenProps> = ({ onUnlock }) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const handlePress = (num: string) => {
    if (pin.length < 4) {
      const newPin = pin + num;
      setPin(newPin);
      if (newPin.length === 4) {
        const success = onUnlock(newPin);
        if (!success) {
          setError(true);
          setTimeout(() => {
            setError(false);
            setPin('');
          }, 600);
        }
      }
    }
  };

  const handleDelete = () => {
    setPin(prev => prev.slice(0, -1));
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white/20 backdrop-blur-xl">
      <motion.div 
        animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
        className="text-center mb-12"
      >
        <div className="w-20 h-20 bg-white/30 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg border border-white/40">
          <Lock className="w-8 h-8 text-slate-700" />
        </div>
        <h1 className="text-2xl font-semibold text-slate-800">Lumina Diary</h1>
        <p className="text-slate-600 mt-2">Enter your PIN to unlock</p>
      </motion.div>

      <div className="flex gap-4 mb-12">
        {[0, 1, 2, 3].map((i) => (
          <div 
            key={i}
            className={`w-4 h-4 rounded-full border-2 border-slate-400 transition-all duration-200 ${
              pin.length > i ? 'bg-slate-700 scale-125' : 'bg-transparent'
            }`}
          />
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(num => (
          <button
            key={num}
            onClick={() => handlePress(num)}
            className="w-16 h-16 rounded-full glass flex items-center justify-center text-xl font-medium text-slate-800 hover:bg-white/40 active:scale-90 transition-all shadow-sm"
          >
            {num}
          </button>
        ))}
        <button className="w-16 h-16 rounded-full flex items-center justify-center text-slate-400">
           <Fingerprint className="w-8 h-8 opacity-40" />
        </button>
        <button
          onClick={() => handlePress('0')}
          className="w-16 h-16 rounded-full glass flex items-center justify-center text-xl font-medium text-slate-800 hover:bg-white/40 active:scale-90 transition-all shadow-sm"
        >
          0
        </button>
        <button
          onClick={handleDelete}
          className="w-16 h-16 rounded-full flex items-center justify-center text-slate-600 hover:text-rose-500 transition-colors"
        >
          <Delete className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default LockScreen;
