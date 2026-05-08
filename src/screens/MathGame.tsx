import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAppStore } from '@/store';
import { ArrowLeft } from 'lucide-react';
import { playAudio, playCorrectSound, playIncorrectSound } from '@/utils/audio';
import confetti from 'canvas-confetti';

const LKG_QUESTIONS = [
  { type: 'count', object: '🍎', count: 3, options: [2, 3, 4] },
  { type: 'count', object: '🎈', count: 1, options: [1, 2, 3] },
  { type: 'count', object: '🐶', count: 5, options: [4, 5, 6] },
];

const UKG_QUESTIONS = [
  { type: 'add', num1: 2, num2: 1, object: '🍎', options: [2, 3, 4] },
  { type: 'add', num1: 3, num2: 2, object: '⭐', options: [4, 5, 6] },
  { type: 'add', num1: 4, num2: 4, object: '🍭', options: [7, 8, 9] },
];

export const MathGame = () => {
  const { setScreen, addStars, grade } = useAppStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [shookIdx, setShookIdx] = useState<number | null>(null);

  const QUESTIONS = grade === 'UKG' ? UKG_QUESTIONS : LKG_QUESTIONS;
  const current = QUESTIONS[currentIndex];

  React.useEffect(() => {
    if (current.type === 'count') {
      playAudio(`How many ${current.object}s do you see?`);
    } else {
      playAudio(`${current.num1} plus ${current.num2} is how many?`);
    }
  }, [currentIndex]);

  const handleAnswer = (answer: number, idx: number) => {
    const correctAnswer = current.type === 'count' ? current.count : (current.num1! + current.num2!);
    if (answer === correctAnswer) {
      playCorrectSound();
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
      setTimeout(() => {
        if (currentIndex < QUESTIONS.length - 1) {
          setCurrentIndex(prev => prev + 1);
        } else {
           playAudio('You are a math genius!');
           addStars(1);
           setTimeout(() => setScreen('home'), 2000);
        }
      }, 1500);
    } else {
      playIncorrectSound();
      setShookIdx(idx);
      setTimeout(() => setShookIdx(null), 500);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 relative overflow-hidden">
      <div className="flex items-center p-6 md:p-10">
         <button 
          onClick={() => setScreen('home')}
          className="p-4 md:p-6 bg-white rounded-3xl shadow-lg active:scale-95 transition-transform border-2 md:border-4 border-slate-100"
        >
          <ArrowLeft className="w-8 h-8 md:w-12 md:h-12 text-slate-700" />
        </button>
        <h2 className="text-2xl md:text-5xl font-black ml-6 md:ml-12 text-slate-700 tracking-tight">
          {current.type === 'count' ? 'Count Them!' : 'Add Them Up!'}
        </h2>
      </div>

      <div className="flex-1 flex flex-col items-center p-6 md:p-12 mt-2">
        <div className="bg-sky-100 p-8 md:p-16 rounded-[3rem] md:rounded-[4rem] shadow-inner mb-8 md:mb-16 min-h-[250px] md:min-h-[400px] w-full flex flex-col justify-center items-center gap-8 md:gap-14 border-4 md:border-8 border-sky-200 relative">
           {current.type === 'count' ? (
             <div className="flex flex-wrap justify-center gap-6 md:gap-12">
               {Array.from({ length: current.count! }).map((_, i) => (
                 <motion.span 
                   key={i}
                   initial={{ scale: 0, opacity: 0 }}
                   animate={{ scale: 1, opacity: 1 }}
                   transition={{ delay: i * 0.1, type: 'spring' }}
                   className="text-6xl md:text-[120px] drop-shadow-xl"
                 >
                   {current.object}
                 </motion.span>
               ))}
             </div>
           ) : (
             <div className="flex items-center gap-6 md:gap-12 flex-wrap justify-center">
               <div className="flex gap-4 md:gap-6">
                 {Array.from({ length: current.num1! }).map((_, i) => (
                   <span key={i} className="text-5xl md:text-[90px] drop-shadow-md">{current.object}</span>
                 ))}
               </div>
               <span className="text-5xl md:text-[100px] font-black text-sky-500 drop-shadow-sm">+</span>
               <div className="flex gap-4 md:gap-6">
                 {Array.from({ length: current.num2! }).map((_, i) => (
                   <span key={i} className="text-5xl md:text-[90px] drop-shadow-md">{current.object}</span>
                 ))}
               </div>
             </div>
           )}
           
           {current.type === 'add' && (
             <div className="text-4xl md:text-[80px] font-black text-slate-600 bg-white/60 px-8 py-4 md:px-16 md:py-8 rounded-[2rem] md:rounded-[3rem] shadow-xl backdrop-blur-md border-2 md:border-4 border-white/50">
               {current.num1} + {current.num2} = ?
             </div>
           )}
        </div>

        <div className="grid grid-cols-3 gap-6 md:gap-12 w-full max-w-5xl">
          {current.options.map((opt, idx) => (
             <motion.button
               key={opt}
               whileHover={{ scale: 1.05, y: -5 }}
               animate={shookIdx === idx ? { x: [-10, 10, -10, 10, 0] } : {}}
               transition={{ duration: 0.4 }}
               onClick={() => handleAnswer(opt, idx)}
               className="bg-white text-5xl md:text-[100px] font-black text-app-pink p-8 md:p-14 rounded-[2.5rem] md:rounded-[4rem] shadow-[0_15px_0_0_#cbd5e1] border-4 md:border-8 border-slate-50 active:translate-y-2 active:shadow-none transition-all flex items-center justify-center"
             >
               {opt}
             </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};
