import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from '@/store';
import { ArrowLeft, ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';
import { playAudio } from '@/utils/audio';
import confetti from 'canvas-confetti';

const LKG_ALPHABETS = [
  { letter: 'A', word: 'Apple', emoji: '🍎', color: 'bg-red-400' },
  { letter: 'B', word: 'Ball', emoji: '⚽', color: 'bg-blue-400' },
  { letter: 'C', word: 'Cat', emoji: '🐱', color: 'bg-yellow-400' },
  { letter: 'D', word: 'Dog', emoji: '🐶', color: 'bg-purple-400' },
  { letter: 'E', word: 'Elephant', emoji: '🐘', color: 'bg-slate-400' },
  { letter: 'F', word: 'Fish', emoji: '🐟', color: 'bg-cyan-400' },
  { letter: 'G', word: 'Grapes', emoji: '🍇', color: 'bg-green-400' },
  { letter: 'H', word: 'Horse', emoji: '🐴', color: 'bg-orange-400' },
  { letter: 'I', word: 'Ice Cream', emoji: '🍦', color: 'bg-pink-400' },
  { letter: 'J', word: 'Joker', emoji: '🤡', color: 'bg-indigo-400' },
  { letter: 'K', word: 'Kite', emoji: '🪁', color: 'bg-sky-400' },
  { letter: 'L', word: 'Lion', emoji: '🦁', color: 'bg-amber-400' },
  { letter: 'M', word: 'Monkey', emoji: '🐒', color: 'bg-red-500' },
  { letter: 'N', word: 'Nest', emoji: '🪹', color: 'bg-emerald-400' },
  { letter: 'O', word: 'Orange', emoji: '🍊', color: 'bg-orange-500' },
  { letter: 'P', word: 'Parrot', emoji: '🦜', color: 'bg-lime-500' },
  { letter: 'Q', word: 'Queen', emoji: '👸', color: 'bg-purple-500' },
  { letter: 'R', word: 'Rabbit', emoji: '🐰', color: 'bg-rose-400' },
  { letter: 'S', word: 'Sun', emoji: '☀️', color: 'bg-yellow-500' },
  { letter: 'T', word: 'Tiger', emoji: '🐯', color: 'bg-orange-600' },
  { letter: 'U', word: 'Umbrella', emoji: '☂️', color: 'bg-blue-500' },
  { letter: 'V', word: 'Van', emoji: '🚐', color: 'bg-slate-500' },
  { letter: 'W', word: 'Watch', emoji: '⌚', color: 'bg-zinc-400' },
  { letter: 'X', word: 'Xylophone', emoji: '🎹', color: 'bg-fuchsia-400' },
  { letter: 'Y', word: 'Yo-Yo', emoji: '🪀', color: 'bg-red-400' },
  { letter: 'Z', word: 'Zebra', emoji: '🦓', color: 'bg-neutral-500' },
];

const UKG_ALPHABETS = [
  { letter: 'Aa', word: 'Ant', emoji: '🐜', color: 'bg-red-500' },
  { letter: 'Bb', word: 'Bear', emoji: '🐻', color: 'bg-blue-500' },
  { letter: 'Cc', word: 'Cake', emoji: '🍰', color: 'bg-yellow-500' },
  { letter: 'Dd', word: 'Duck', emoji: '🦆', color: 'bg-purple-500' },
  { letter: 'Ee', word: 'Egg', emoji: '🥚', color: 'bg-slate-500' },
  { letter: 'Ff', word: 'Frog', emoji: '🐸', color: 'bg-cyan-500' },
  { letter: 'Gg', word: 'Goat', emoji: '🐐', color: 'bg-green-500' },
  { letter: 'Hh', word: 'Hat', emoji: '👒', color: 'bg-orange-500' },
  { letter: 'Ii', word: 'Igloo', emoji: '❄️', color: 'bg-pink-500' },
  { letter: 'Jj', word: 'Jam', emoji: '🍓', color: 'bg-indigo-500' },
  { letter: 'Kk', word: 'King', emoji: '👑', color: 'bg-sky-500' },
  { letter: 'Ll', word: 'Lamp', emoji: '💡', color: 'bg-amber-500' },
  { letter: 'Mm', word: 'Moon', emoji: '🌙', color: 'bg-red-600' },
  { letter: 'Nn', word: 'Nut', emoji: '🥜', color: 'bg-emerald-500' },
  { letter: 'Oo', word: 'Owl', emoji: '🦉', color: 'bg-orange-600' },
  { letter: 'Pp', word: 'Pig', emoji: '🐷', color: 'bg-lime-600' },
  { letter: 'Qq', word: 'Quilt', emoji: '🧵', color: 'bg-purple-600' },
  { letter: 'Rr', word: 'Rain', emoji: '🌧️', color: 'bg-rose-500' },
  { letter: 'Ss', word: 'Star', emoji: '⭐', color: 'bg-yellow-600' },
  { letter: 'Tt', word: 'Train', emoji: '🚂', color: 'bg-orange-700' },
  { letter: 'Uu', word: 'Up', emoji: '⬆️', color: 'bg-blue-600' },
  { letter: 'Vv', word: 'Vase', emoji: '🏺', color: 'bg-slate-600' },
  { letter: 'Ww', word: 'Wolf', emoji: '🐺', color: 'bg-zinc-500' },
  { letter: 'Xx', word: 'Box', emoji: '📦', color: 'bg-fuchsia-500' },
  { letter: 'Yy', word: 'Yacht', emoji: '⛵', color: 'bg-red-500' },
  { letter: 'Zz', word: 'Zip', emoji: '🤐', color: 'bg-neutral-600' },
];

export const AlphabetLearning = () => {
  const { setScreen, addCoins, grade, englishMode } = useAppStore();
  const [currentIndex, setCurrentIndex] = useState(0);

  const ALPHABETS = grade === 'UKG' ? UKG_ALPHABETS : LKG_ALPHABETS;
  const current = ALPHABETS[currentIndex];

  const handleNext = () => {
    if (currentIndex < ALPHABETS.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      // Reward at end
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      playAudio('Amazing job! You finished your lesson.');
      addCoins(10);
      setTimeout(() => setScreen('english_menu'), 2000);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const playContent = () => {
    switch (englishMode) {
      case 'simple':
        playAudio(current.letter);
        break;
      case 'words':
        playAudio(`${current.letter} for ${current.word}`);
        break;
      case 'spelling':
        playAudio(`${current.word}. ${current.word.split('').join(' ')}`);
        break;
      case 'phonics':
        playAudio(`Letter ${current.letter} makes the sound...`);
        break;
      default:
        playAudio(`${current.letter} for ${current.word}`);
    }
  };

  // Play content on mount or when index changes
  React.useEffect(() => {
    playContent();
  }, [currentIndex, englishMode]);

  return (
    <div className="flex flex-col h-full bg-slate-50 relative overflow-hidden">
      <div className="flex items-center p-4 md:p-6">
        <button 
          onClick={() => setScreen('english_menu')}
          className="p-3 md:p-4 bg-white rounded-2xl shadow-lg active:scale-95 transition-transform border-2 md:border-4 border-slate-100"
        >
          <ArrowLeft className="w-6 h-6 md:w-8 md:h-8 text-slate-700" />
        </button>
        <div className="w-full bg-slate-200 h-3 md:h-6 rounded-full mx-6 md:mx-12 overflow-hidden shadow-inner border-2 border-white">
           <div 
             className="bg-app-green h-full rounded-full transition-all duration-300 shadow-[0_0_10px_rgba(34,197,94,0.5)]"
             style={{ width: `${((currentIndex + 1) / ALPHABETS.length) * 100}%` }}
           />
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 pb-24 md:pb-32 relative">
         <AnimatePresence mode="popLayout">
           <motion.div
             key={current.letter}
             initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
             animate={{ scale: 1, opacity: 1, rotate: 0 }}
             exit={{ scale: 0.8, opacity: 0, rotate: 5 }}
             transition={{ type: 'spring', bounce: 0.5 }}
             onClick={playContent}
             className={`${current.color} w-full max-w-3xl md:min-h-[350px] rounded-[3rem] p-8 md:p-12 flex flex-col items-center justify-center shadow-[0_12px_0_0_rgba(0,0,0,0.1)] border-[8px] md:border-[12px] border-white cursor-pointer hover:rotate-1 transition-transform`}
           >
              <h1 className="text-[100px] md:text-[180px] leading-none font-black text-white drop-shadow-lg">
                {current.letter}
              </h1>
              
              {englishMode !== 'simple' && (
                <div className="flex items-center gap-4 md:gap-8 mt-6 md:mt-10 bg-white/20 px-6 py-3 md:px-10 md:py-4 rounded-full backdrop-blur-md shadow-lg border-2 border-white/30">
                  <span className="text-4xl md:text-6xl">{current.emoji}</span>
                  <span className="text-3xl md:text-5xl font-black text-white capitalize tracking-wide">
                    {englishMode === 'spelling' ? current.word.split('').join('-') : current.word}
                  </span>
                  <Volume2 className="w-8 h-8 md:w-16 md:h-16 text-white ml-2 opacity-90 animate-pulse" />
                </div>
              )}
           </motion.div>
         </AnimatePresence>
      </div>

      <div className="fixed bottom-6 md:bottom-10 left-0 right-0 px-6 md:px-16 flex justify-between items-center w-full max-w-6xl mx-auto z-20">
        <button 
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className={`p-4 md:p-6 rounded-[1.5rem] md:rounded-[2rem] ${currentIndex === 0 ? 'bg-slate-200 opacity-50' : 'bg-white shadow-[0_8px_0_0_#cbd5e1] border-2 md:border-4 border-slate-100'} active:translate-y-1 active:shadow-none transition-all hover:scale-105`}
        >
          <ChevronLeft className="w-8 h-8 md:w-12 md:h-12 text-slate-700" />
        </button>
        
        <div className="hidden md:block text-slate-400 font-black text-xl lg:text-3xl uppercase tracking-tighter opacity-40">
          Letter {currentIndex + 1} / {ALPHABETS.length}
        </div>

        <button 
          onClick={handleNext}
          className="p-4 md:p-6 rounded-[1.5rem] md:rounded-[2rem] bg-app-blue shadow-[0_8px_0_0_#2E9DE0] border-2 md:border-4 border-white/20 active:translate-y-1 active:shadow-none transition-all flex items-center gap-3 text-white font-black text-2xl md:text-4xl px-10 md:px-16 hover:scale-105"
        >
          {currentIndex === ALPHABETS.length - 1 ? 'FINISH!' : <ChevronRight className="w-8 h-8 md:w-12 md:h-12" />}
        </button>
      </div>
    </div>
  );
};
