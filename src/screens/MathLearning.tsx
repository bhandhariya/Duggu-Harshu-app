import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from '@/store';
import { ArrowLeft, ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';
import { playAudio, playCorrectSound, playIncorrectSound } from '@/utils/audio';
import confetti from 'canvas-confetti';

const NUMBERS = Array.from({ length: 20 }, (_, i) => ({
  value: i + 1,
  word: (i + 1).toString(),
  emoji: '🍎',
  color: [
    'bg-red-400', 'bg-blue-400', 'bg-green-400', 'bg-yellow-400', 'bg-purple-400',
    'bg-orange-400', 'bg-pink-400', 'bg-indigo-400', 'bg-cyan-400', 'bg-emerald-400'
  ][i % 10]
}));

const SHAPES = [
  { name: 'Circle', char: '⭕', word: 'गोला (Circle)', color: 'bg-red-400' },
  { name: 'Square', char: '⬛', word: 'वर्ग (Square)', color: 'bg-blue-400' },
  { name: 'Triangle', char: '🔺', word: 'त्रिकोण (Triangle)', color: 'bg-green-400' },
  { name: 'Star', char: '⭐', word: 'तारा (Star)', color: 'bg-yellow-400' },
  { name: 'Heart', char: '❤️', word: 'दिल (Heart)', color: 'bg-pink-400' },
];

export const MathLearning = () => {
  const { setScreen, addCoins, mathMode } = useAppStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [shookIdx, setShookIdx] = useState<number | null>(null);

  const DATA = mathMode === 'shapes' ? SHAPES : NUMBERS;
  const current = DATA[currentIndex % DATA.length];

  const handleNext = () => {
    if (currentIndex < DATA.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      playAudio('शाबाश! आपने गणित का पाठ पूरा किया।');
      addCoins(10);
      setTimeout(() => setScreen('math_menu'), 2000);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(prev => prev - 1);
  };

  const playContent = () => {
    if (mathMode === 'shapes') {
      playAudio(current.word);
      return;
    }

    switch (mathMode) {
      case 'counting': playAudio(`${current.value}. एक, दो, तीन...`); break;
      case 'recognition': playAudio(`यह कौन सा अंक है? यह है ${current.value}`); break;
      case 'addition': playAudio(`${current.value} जमा एक कितना होता है?`); break;
      case 'subtraction': playAudio(`${current.value} में से एक घटाएं?`); break;
      case 'missing': playAudio(`${current.value - 1} के बाद क्या आता है?`); break;
      case 'comparison': playAudio(`बड़ा और छोटा पहचानो`); break;
      case 'quiz': playAudio(`अंक ${current.value} कहाँ है?`); break;
      default: playAudio(current.value.toString());
    }
  };

  React.useEffect(() => {
    playContent();
  }, [currentIndex, mathMode]);

  const handleAnswer = (val: number | string, idx: number) => {
    const isCorrect = val === current.value || val === current.name;
    if (isCorrect) {
      playCorrectSound();
      confetti({ particleCount: 30, spread: 40 });
      setTimeout(handleNext, 1500);
    } else {
      playIncorrectSound();
      setShookIdx(idx);
      setTimeout(() => setShookIdx(null), 500);
    }
  };

  const renderGame = () => {
    const options = [
      DATA[currentIndex],
      DATA[(currentIndex + 3) % DATA.length],
      DATA[(currentIndex + 7) % DATA.length],
    ].sort(() => Math.random() - 0.5);

    switch (mathMode) {
      case 'quiz':
      case 'recognition':
      case 'missing':
        return (
          <div className="grid grid-cols-3 gap-6 w-full max-w-4xl px-4">
            {options.map((opt, i) => (
              <motion.button
                key={i}
                animate={shookIdx === i ? { x: [-10, 10, -10, 10, 0] } : {}}
                onClick={() => handleAnswer('value' in opt ? opt.value : opt.name, i)}
                className="bg-white p-8 md:p-14 rounded-[3rem] shadow-xl text-6xl md:text-9xl font-black text-slate-700 border-8 border-slate-100 active:scale-95 transition-transform"
              >
                {'value' in opt ? opt.value : opt.char}
              </motion.button>
            ))}
          </div>
        );
      case 'addition':
        return (
          <div className="flex flex-col items-center gap-8 bg-white/50 p-10 rounded-[4rem] shadow-inner">
             <div className="text-7xl md:text-[120px] font-black text-slate-700">
               {current.value} + 1 = ?
             </div>
             <div className="grid grid-cols-3 gap-6">
                {[current.value + 1, current.value + 2, current.value - 1].sort(() => Math.random() - 0.5).map((n, i) => (
                   <button key={i} onClick={() => handleAnswer(n - 1 === current.value ? current.value : -1, i)} className="bg-white p-8 md:p-12 rounded-[2rem] text-4xl md:text-7xl font-black shadow-lg">{n}</button>
                ))}
             </div>
          </div>
        );
      case 'counting':
        return (
          <div className={`${current.color} w-full max-w-3xl md:min-h-[400px] rounded-[4rem] p-10 md:p-16 flex flex-col items-center justify-center shadow-2xl border-[12px] border-white`}>
             <h1 className="text-[120px] md:text-[200px] font-black text-white drop-shadow-lg">{current.value}</h1>
             <div className="flex flex-wrap justify-center gap-3 mt-8">
                {Array.from({ length: current.value }).map((_, i) => (
                   <motion.span key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.05 }} className="text-4xl md:text-6xl">🍎</motion.span>
                ))}
             </div>
          </div>
        );
      case 'shapes':
        return (
          <div className={`${current.color} w-full max-w-3xl md:min-h-[400px] rounded-[4rem] p-10 md:p-16 flex flex-col items-center justify-center shadow-2xl border-[12px] border-white`}>
             <span className="text-[150px] md:text-[250px] drop-shadow-2xl">{current.char}</span>
             <h2 className="text-4xl md:text-7xl font-black text-white mt-8 tracking-wide">{current.word}</h2>
          </div>
        );
      default:
        return (
          <div className={`${current.color} w-full max-w-3xl md:min-h-[350px] rounded-[4rem] p-10 md:p-16 flex flex-col items-center justify-center shadow-2xl border-[12px] border-white`}>
            <h1 className="text-[150px] md:text-[250px] font-black text-white drop-shadow-lg">{current.value}</h1>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 relative overflow-hidden">
      <div className="flex items-center p-4 md:p-6">
        <button 
          onClick={() => setScreen('math_menu')}
          className="p-3 md:p-4 bg-white rounded-2xl shadow-lg active:scale-95 transition-transform border-2 md:border-4 border-slate-100"
        >
          <ArrowLeft className="w-6 h-6 md:w-8 md:h-8 text-slate-700" />
        </button>
        <div className="w-full bg-slate-200 h-3 md:h-6 rounded-full mx-6 md:mx-12 overflow-hidden shadow-inner border-2 md:border-4 border-white">
           <div 
             className="bg-app-yellow h-full rounded-full transition-all duration-300 shadow-[0_0_10px_rgba(234,179,8,0.5)]"
             style={{ width: `${((currentIndex + 1) / DATA.length) * 100}%` }}
           />
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 pb-24 md:pb-32 relative">
         <AnimatePresence mode="popLayout">
           <motion.div
             key={`${currentIndex}-${mathMode}`}
             initial={{ scale: 0.8, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             exit={{ scale: 0.8, opacity: 0 }}
             className="w-full flex justify-center"
           >
              {renderGame()}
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
          अंक {currentIndex + 1} / {DATA.length}
        </div>

        <button 
          onClick={handleNext}
          className="p-4 md:p-6 rounded-[1.5rem] md:rounded-[2rem] bg-app-yellow shadow-[0_8px_0_0_#C9A449] border-2 md:border-4 border-white/20 active:translate-y-1 active:shadow-none transition-all flex items-center gap-3 text-white font-black text-2xl md:text-4xl px-10 md:px-16 hover:scale-105"
        >
          {currentIndex === DATA.length - 1 ? 'पूर्ण!' : <ChevronRight className="w-8 h-8 md:w-12 md:h-12" />}
        </button>
      </div>
    </div>
  );
};
