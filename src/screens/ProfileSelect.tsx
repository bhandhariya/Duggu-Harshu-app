import { motion } from 'motion/react';
import { useAppStore } from '@/store';
import { Button } from '@/components/ui/Button';
import { playAudio } from '@/utils/audio';

const PROFILES = [
  { id: 1, name: 'Devis (Duggu)', grade: 'UKG' as const, emoji: '🦁', color: 'bg-app-blue', shadow: 'shadow-[#2E9DE0]' },
  { id: 2, name: 'Harshu', grade: 'LKG' as const, emoji: '🦊', color: 'bg-app-pink', shadow: 'shadow-[#D64D81]' },
];

export const ProfileSelect = () => {
  const { setProfile } = useAppStore();

  const handleSelect = (profile: typeof PROFILES[0]) => {
    playAudio(`Welcome, ${profile.name}! Let's learn for ${profile.grade}.`);
    setProfile(profile.name, profile.id, profile.grade);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 p-6">
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mt-10 mb-8"
      >
        <h2 className="text-4xl font-black text-slate-800 drop-shadow-sm">Who's Here?</h2>
        <p className="text-slate-500 font-bold mt-2 text-lg">Pick your name to start!</p>
      </motion.div>

      <div className="flex flex-col gap-6 mt-8 flex-1 justify-center">
        {PROFILES.map((profile, idx) => (
          <motion.button
            key={profile.id}
            initial={{ x: idx % 2 === 0 ? -50 : 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: idx * 0.1, type: 'spring' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSelect(profile)}
            className={`flex items-center p-6 rounded-[2.5rem] ${profile.color} shadow-[0_12px_0_0_rgba(0,0,0,0.15)] border-4 border-white gap-6`}
          >
            <div className="bg-white rounded-3xl p-4 shadow-inner text-5xl">
              {profile.emoji}
            </div>
            <div className="flex flex-col items-start">
              <span className="text-white font-black text-2xl">{profile.name}</span>
              <span className="text-white/80 font-bold text-lg bg-black/10 px-3 py-1 rounded-full mt-1">
                Class: {profile.grade}
              </span>
            </div>
          </motion.button>
        ))}
      </div>
      
      <div className="pb-8 text-center pt-4">
         <p className="text-slate-400 font-bold text-sm">Magic Learning Academy ✨</p>
      </div>
    </div>
  );
};
