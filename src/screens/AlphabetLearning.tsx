import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from '@/store';
import { ArrowLeft, ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';
import { playAudio } from '@/utils/audio';
import confetti from 'canvas-confetti';

const LKG_ALPHABETS = [
  { letter: 'A', word: 'Apple', emoji: '🍎', color: 'bg-red-400' },
  { letter: 'B', word: 'Ball', emoji: '⚽', color: 'bg-app-blue' },
  { letter: 'C', word: 'Cat', emoji: '🐱', color: 'bg-app-yellow' },
  { letter: 'D', word: 'Dog', emoji: '🐶', color: 'bg-app-purple' },
  { letter: 'E', word: 'Elephant', emoji: '🐘', color: 'bg-slate-400' },
];

const UKG_ALPHABETS = [
  { letter: 'Aa', word: 'Ant', emoji: '🐜', color: 'bg-red-500' },
  { letter: 'Bb', word: 'Bear', emoji: '🐻', color: 'bg-app-blue' },
  { letter: 'Cc', word: 'Cake', emoji: '🍰', color: 'bg-app-yellow' },
  { letter: 'Dd', word: 'Duck', emoji: '🦆', color: 'bg-app-purple' },
  { letter: 'Ee', word: 'Egg', emoji: '🥚', color: 'bg-slate-500' },
];

export const AlphabetLearning = () => {
  const { setScreen, addCoins, grade } = useAppStore();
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
      setTimeout(() => setScreen('home'), 2000);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const playLetter = () => playAudio(current.letter);
  const playWord = () => playAudio(`${current.letter} for ${current.word}`);

  // Play letter on mount or when index changes
  React.useEffect(() => {
    playWord();
  }, [currentIndex]);

  return (
    <div className="flex flex-col h-full bg-slate-50 relative overflow-hidden">
      <div className="flex items-center p-6 md:p-10">
        <button 
          onClick={() => setScreen('home')}
          className="p-4 md:p-6 bg-white rounded-3xl shadow-lg active:scale-95 transition-transform border-2 md:border-4 border-slate-100"
        >
          <ArrowLeft className="w-8 h-8 md:w-12 md:h-12 text-slate-700" />
        </button>
        <div className="w-full bg-slate-200 h-4 md:h-8 rounded-full mx-8 md:mx-16 overflow-hidden shadow-inner border-2 md:border-4 border-white">
           <div 
             className="bg-app-green h-full rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(34,197,94,0.5)]"
             style={{ width: `${((currentIndex + 1) / ALPHABETS.length) * 100}%` }}
           />
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 pb-32 md:pb-40 relative">
         <AnimatePresence mode="popLayout">
           <motion.div
             key={current.letter}
             initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
             animate={{ scale: 1, opacity: 1, rotate: 0 }}
             exit={{ scale: 0.8, opacity: 0, rotate: 5 }}
             transition={{ type: 'spring', bounce: 0.5 }}
             onClick={playWord}
             className={`${current.color} w-full max-w-4xl md:min-h-[450px] rounded-[4rem] p-10 md:p-16 flex flex-col items-center justify-center shadow-[0_20px_0_0_rgba(0,0,0,0.1)] border-[10px] md:border-[15px] border-white cursor-pointer hover:rotate-1 transition-transform`}
           >
              <h1 className="text-[120px] md:text-[220px] leading-none font-black text-white drop-shadow-xl">
                {current.letter}
              </h1>
              <div className="flex items-center gap-6 md:gap-10 mt-8 md:mt-12 bg-white/20 px-8 py-4 md:px-12 md:py-6 rounded-full backdrop-blur-md shadow-lg border-2 border-white/30">
                <span className="text-5xl md:text-8xl">{current.emoji}</span>
                <span className="text-4xl md:text-7xl font-black text-white capitalize tracking-wide">{current.word}</span>
                <Volume2 className="w-10 h-10 md:w-20 md:h-20 text-white ml-2 opacity-90 animate-pulse" />
              </div>
           </motion.div>
         </AnimatePresence>
      </div>

      <div className="fixed bottom-8 md:bottom-12 left-0 right-0 px-8 md:px-24 flex justify-between items-center w-full max-w-7xl mx-auto z-20">
        <button 
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className={`p-6 md:p-8 rounded-[2rem] ${currentIndex === 0 ? 'bg-slate-200 opacity-50' : 'bg-white shadow-[0_10px_0_0_#cbd5e1] border-2 md:border-4 border-slate-100'} active:translate-y-2 active:shadow-none transition-all hover:scale-105`}
        >
          <ChevronLeft className="w-10 h-10 md:w-16 md:h-16 text-slate-700" />
        </button>
        
        <div className="hidden md:block text-slate-400 font-black text-2xl lg:text-4xl uppercase tracking-tighter opacity-40">
          Step {currentIndex + 1} / {ALPHABETS.length}
        </div>

        <button 
          onClick={handleNext}
          className="p-6 md:p-8 rounded-[2rem] bg-app-blue shadow-[0_10px_0_0_#2E9DE0] border-2 md:border-4 border-white/20 active:translate-y-2 active:shadow-none transition-all flex items-center gap-4 text-white font-black text-3xl md:text-5xl px-12 md:px-20 hover:scale-105"
        >
          {currentIndex === ALPHABETS.length - 1 ? 'FINISH!' : <ChevronRight className="w-10 h-10 md:w-16 md:h-16" />}
        </button>
      </div>
    </div>
  );
};
