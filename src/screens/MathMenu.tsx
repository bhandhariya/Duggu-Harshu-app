import { motion } from 'motion/react';
import { useAppStore } from '@/store';
import { ArrowLeft } from 'lucide-react';
import { playAudio } from '@/utils/audio';

const MODES = [
  { id: 'counting', title: 'गिनती (Counting)', subtitle: '1 to 20', emoji: '🔢', color: 'bg-app-yellow', shadow: '#C9A449' },
  { id: 'recognition', title: 'पहचान (Numbers)', subtitle: 'Find the number', emoji: '🎯', color: 'bg-blue-400', shadow: '#3B82F6' },
  { id: 'addition', title: 'जोड़ (Addition)', subtitle: 'Fun with Plus', emoji: '➕', color: 'bg-green-400', shadow: '#22C55E' },
  { id: 'subtraction', title: 'घटाव (Subtract)', subtitle: 'Fun with Minus', emoji: '➖', color: 'bg-red-400', shadow: '#EF4444' },
  { id: 'shapes', title: 'आकार (Shapes)', subtitle: 'Circle, Square...', emoji: '📐', color: 'bg-purple-400', shadow: '#8B5CF6' },
  { id: 'comparison', title: 'तुलना (Big/Small)', subtitle: 'Which is more?', emoji: '⚖️', color: 'bg-orange-400', shadow: '#F97316' },
  { id: 'missing', title: 'खाली स्थान', subtitle: 'Missing Numbers', emoji: '🧩', color: 'bg-teal-400', shadow: '#14B8A6' },
  { id: 'writing', title: 'लिखना (Writing)', subtitle: 'Trace numbers', emoji: '✍️', color: 'bg-pink-400', shadow: '#EC4899' },
  { id: 'pattern', title: 'पैटर्न (Patterns)', subtitle: 'What comes next?', emoji: '🔄', color: 'bg-indigo-400', shadow: '#6366F1' },
  { id: 'quiz', title: 'गणित प्रश्न (Quiz)', subtitle: 'Master Test', emoji: '🏆', color: 'bg-emerald-400', shadow: '#10B981' },
] as const;

export const MathMenu = () => {
  const { setScreen, setMathMode } = useAppStore();

  const handleSelect = (mode: typeof MODES[number]) => {
    playAudio(`चलो ${mode.title} के साथ खेलते हैं!`);
    setMathMode(mode.id);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 p-4 md:p-8 overflow-hidden">
      <div className="flex items-center mb-6 md:mb-10">
        <button 
          onClick={() => setScreen('home')}
          className="p-3 md:p-4 bg-white rounded-2xl md:rounded-3xl shadow-lg active:scale-95 transition-transform"
        >
          <ArrowLeft className="w-6 h-6 md:w-8 md:h-8 text-slate-700" />
        </button>
        <h2 className="text-2xl md:text-5xl font-black ml-4 md:ml-8 text-slate-800 tracking-tight">अंकों की दुनिया (Maths)</h2>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 w-full max-w-[1400px]">
          {MODES.map((mode, idx) => (
            <motion.button
              key={mode.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleSelect(mode)}
              className={`${mode.color} p-1 pb-2 rounded-[2rem] shadow-lg transition-transform h-full`}
              style={{ boxShadow: `0 6px 0 0 ${mode.shadow}` }}
            >
              <div className="bg-white h-full rounded-[1.8rem] p-4 md:p-6 flex flex-col items-center gap-2 md:gap-3 text-center min-h-[140px] md:min-h-[180px] justify-center">
                <div className="text-4xl md:text-5xl">{mode.emoji}</div>
                <div>
                  <h3 className="text-base md:text-xl font-black text-slate-800 leading-tight">{mode.title}</h3>
                  <p className="text-[8px] md:text-xs font-bold text-slate-500 uppercase tracking-tighter mt-1">{mode.subtitle}</p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
      
      <div className="mt-6 text-center opacity-30 font-black text-xs md:text-sm tracking-widest uppercase">
        Magic Learning Academy
      </div>
    </div>
  );
};
