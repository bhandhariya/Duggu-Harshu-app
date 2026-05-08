import { motion } from 'motion/react';
import { useAppStore } from '@/store';
import { ArrowLeft } from 'lucide-react';
import { playAudio } from '@/utils/audio';

const MODES = [
  { id: 'swar', title: 'स्वर (Swar)', subtitle: 'अ से अः', emoji: '🍎', color: 'bg-red-400', shadow: '#EF4444' },
  { id: 'vyanjan', title: 'व्यंजन (Vyanjan)', subtitle: 'क से ज्ञ', emoji: '🐘', color: 'bg-blue-400', shadow: '#3B82F6' },
  { id: 'words', title: 'शब्द (Words)', subtitle: 'अ से अनार', emoji: '📖', color: 'bg-orange-400', shadow: '#F97316' },
  { id: 'varnamala', title: 'वर्णमाला (Varnamala)', subtitle: 'Full List', emoji: '📜', color: 'bg-yellow-400', shadow: '#EAB308' },
  { id: 'rhymes', title: 'कविता (Rhymes)', subtitle: 'Auto Play', emoji: '🎶', color: 'bg-lime-400', shadow: '#84CC16' },
  { id: 'quiz', title: 'प्रश्न (Quiz)', subtitle: 'Find Letter', emoji: '❓', color: 'bg-green-400', shadow: '#22C55E' },
  { id: 'tracing', title: 'लिखना (Tracing)', subtitle: 'Learn Writing', emoji: '✍️', color: 'bg-emerald-400', shadow: '#10B981' },
  { id: 'missing', title: 'खाली स्थान', subtitle: 'What Next?', emoji: '🧩', color: 'bg-teal-400', shadow: '#14B8A6' },
  { id: 'matching', title: 'मिलान (Match)', subtitle: 'Letter-Picture', emoji: '↔️', color: 'bg-cyan-400', shadow: '#06B6D4' },
  { id: 'sounds', title: 'ध्वनि (Sounds)', subtitle: 'Phonics Fun', emoji: '👂', color: 'bg-sky-400', shadow: '#0EA5E9' },
] as const;

export const HindiMenu = () => {
  const { setScreen, setHindiMode } = useAppStore();

  const handleSelect = (mode: typeof MODES[number]) => {
    playAudio(`चलो ${mode.title} सीखते हैं!`);
    setHindiMode(mode.id);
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
        <h2 className="text-2xl md:text-5xl font-black ml-4 md:ml-8 text-slate-800 tracking-tight">हिंदी जगत (Hindi)</h2>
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
