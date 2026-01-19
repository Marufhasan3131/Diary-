
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Camera, Shield, Palette, Save } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { UserProfile, ThemeType } from '../types';

interface ProfileViewProps {
  profile: UserProfile;
  onUpdate: (profile: Partial<UserProfile>) => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ profile, onUpdate }) => {
  const navigate = useNavigate();
  const [localProfile, setLocalProfile] = useState(profile);

  const handleSave = () => {
    onUpdate(localProfile);
    navigate('/');
  };

  const themes: { id: ThemeType; label: string; color: string }[] = [
    { id: 'lavender', label: 'Lavender', color: 'bg-purple-400' },
    { id: 'mint', label: 'Mint', color: 'bg-emerald-400' },
    { id: 'peach', label: 'Peach', color: 'bg-rose-400' },
    { id: 'sky', label: 'Sky', color: 'bg-sky-400' }
  ];

  return (
    <div className="max-w-xl mx-auto px-6 py-10 min-h-screen flex flex-col">
      <header className="flex items-center gap-4 mb-10">
        <button 
          onClick={() => navigate('/')}
          className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white/40 transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-slate-700" />
        </button>
        <h1 className="text-2xl font-bold text-slate-800">Your Profile</h1>
      </header>

      <div className="flex-1 space-y-6">
        <div className="flex flex-col items-center mb-8">
          <div className="relative group">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl">
              <img src={localProfile.avatar} alt="Profile" className="w-full h-full object-cover" />
            </div>
            <button className="absolute bottom-0 right-0 w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-lg border-2 border-white hover:scale-110 transition-transform">
              <Camera className="w-5 h-5" />
            </button>
          </div>
          <input 
            type="text" 
            value={localProfile.name}
            onChange={(e) => setLocalProfile({ ...localProfile, name: e.target.value })}
            className="mt-6 text-2xl font-bold text-slate-800 text-center bg-transparent border-b-2 border-transparent focus:border-indigo-300 focus:outline-none px-4"
          />
        </div>

        <GlassCard>
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Bio</h3>
          <textarea
            value={localProfile.bio}
            onChange={(e) => setLocalProfile({ ...localProfile, bio: e.target.value })}
            className="w-full bg-transparent text-slate-700 focus:outline-none resize-none h-24 text-lg leading-relaxed"
            placeholder="Tell your story..."
          />
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-4 mb-6">
            <Palette className="w-5 h-5 text-indigo-500" />
            <h3 className="font-semibold text-slate-800">App Appearance</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {themes.map(t => (
              <button
                key={t.id}
                onClick={() => setLocalProfile({ ...localProfile, theme: t.id })}
                className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${
                  localProfile.theme === t.id ? 'border-indigo-500 bg-white/40' : 'border-transparent glass'
                }`}
              >
                <div className={`w-6 h-6 rounded-full ${t.color}`} />
                <span className="font-medium text-slate-700">{t.label}</span>
              </button>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Shield className="w-5 h-5 text-indigo-500" />
              <h3 className="font-semibold text-slate-800">Security PIN</h3>
            </div>
            <input
              type="password"
              maxLength={4}
              value={localProfile.pin}
              onChange={(e) => setLocalProfile({ ...localProfile, pin: e.target.value.replace(/\D/g, '') })}
              className="w-20 bg-white/40 px-3 py-2 rounded-lg text-center font-bold tracking-[0.5em] focus:outline-none"
            />
          </div>
        </GlassCard>
      </div>

      <button 
        onClick={handleSave}
        className="mt-10 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-200 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
      >
        <Save className="w-5 h-5" /> Save Profile
      </button>
    </div>
  );
};

export default ProfileView;
