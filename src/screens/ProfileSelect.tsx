import { motion } from 'motion/react';
import { useAppStore } from '@/store';
import { Button } from '@/components/ui/Button';
import { playAudio } from '@/utils/audio';

const PROFILES = [
  { id: 1, name: 'Devis (Duggu)', grade: 'UKG' as const, emoji: '🦁', color: 'bg-app-blue', type: 'real' },
  { id: 2, name: 'Harshu', grade: 'LKG' as const, emoji: '🦊', color: 'bg-app-pink', type: 'real' },
  { id: 3, name: 'Demo UKG', grade: 'UKG' as const, emoji: '🎓', color: 'bg-app-purple', type: 'demo' },
  { id: 4, name: 'Demo LKG', grade: 'LKG' as const, emoji: '🎈', color: 'bg-app-green', type: 'demo' },
];

export const ProfileSelect = () => {
  const { setProfile } = useAppStore();

  const handleSelect = (profile: typeof PROFILES[0]) => {
    const message = profile.type === 'demo' 
      ? `Starting demo for ${profile.grade}.` 
      : `Welcome, ${profile.name}! Let's learn for ${profile.grade}.`;
    playAudio(message);
    setProfile(profile.name, profile.id, profile.grade);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 p-8 md:p-20 overflow-y-auto">
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-12 md:mb-20"
      >
        <h2 className="text-5xl md:text-8xl font-black text-slate-800 drop-shadow-sm tracking-tight">Magic Learning</h2>
        <p className="text-slate-500 font-bold mt-6 text-2xl md:text-4xl">Pick a profile to start!</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 w-full max-w-[1600px] mx-auto">
        {PROFILES.map((profile, idx) => (
          <motion.button
            key={profile.id}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.05, y: -10 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSelect(profile)}
            className={`flex flex-col items-center p-10 md:p-14 rounded-[4rem] ${profile.color} shadow-[0_20px_0_0_rgba(0,0,0,0.1)] border-8 border-white text-center relative overflow-hidden group`}
          >
            <div className="absolute top-0 right-0 p-4">
               <span className={`text-xs md:text-base font-black uppercase px-4 py-2 rounded-full ${profile.type === 'demo' ? 'bg-white/20 text-white' : 'bg-yellow-400 text-slate-800 shadow-md'}`}>
                 {profile.type}
               </span>
            </div>
            <div className="bg-white rounded-[3rem] p-8 md:p-10 shadow-inner text-7xl md:text-9xl group-hover:rotate-12 transition-transform mb-8">
              {profile.emoji}
            </div>
            <div className="flex flex-col items-center">
              <span className="text-white font-black text-3xl md:text-5xl leading-tight mb-2">{profile.name}</span>
              <span className="text-white/90 font-bold text-xl md:text-3xl bg-black/10 px-6 py-2 rounded-full">Class: {profile.grade}</span>
            </div>
          </motion.button>
        ))}
      </div>
      
      <div className="mt-auto pt-20 text-center">
         <p className="text-slate-400 font-black text-2xl md:text-4xl opacity-50 uppercase tracking-widest">✨ Learning is Fun with Chintu! ✨</p>
      </div>
    </div>
  );
};
