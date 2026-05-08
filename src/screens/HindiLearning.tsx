import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from '@/store';
import { ArrowLeft, ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';
import { playAudio } from '@/utils/audio';
import confetti from 'canvas-confetti';

const SWAR = [
  { char: 'अ', word: 'अनार', emoji: '🍎', color: 'bg-red-400' },
  { char: 'आ', word: 'आम', emoji: '🥭', color: 'bg-yellow-400' },
  { char: 'इ', word: 'इमली', emoji: '🍂', color: 'bg-green-400' },
  { char: 'ई', word: 'ईख', emoji: '🎋', color: 'bg-emerald-400' },
  { char: 'उ', word: 'उल्लू', emoji: '🦉', color: 'bg-blue-400' },
  { char: 'ऊ', word: 'ऊन', emoji: '🧶', color: 'bg-indigo-400' },
  { char: 'ऋ', word: 'ऋषि', emoji: '🧘', color: 'bg-orange-400' },
  { char: 'ए', word: 'एड़ी', emoji: '🦶', color: 'bg-pink-400' },
  { char: 'ऐ', word: 'ऐनक', emoji: '👓', color: 'bg-slate-400' },
  { char: 'ओ', word: 'ओखली', emoji: '🥣', color: 'bg-amber-400' },
  { char: 'औ', word: 'औरत', emoji: '👩', color: 'bg-purple-400' },
  { char: 'अं', word: 'अंगूर', emoji: '🍇', color: 'bg-lime-400' },
  { char: 'अः', word: 'empty', emoji: '✨', color: 'bg-neutral-400' },
];

const VYANJAN = [
  { char: 'क', word: 'कबूतर', emoji: '🕊️', color: 'bg-red-500' },
  { char: 'ख', word: 'खरगोश', emoji: '🐰', color: 'bg-blue-500' },
  { char: 'ग', word: 'गमला', emoji: '🪴', color: 'bg-green-500' },
  { char: 'घ', word: 'घर', emoji: '🏠', color: 'bg-yellow-500' },
  { char: 'च', word: 'चम्मच', emoji: '🥄', color: 'bg-purple-500' },
  { char: 'छ', word: 'छाता', emoji: '☂️', color: 'bg-cyan-500' },
  { char: 'ज', word: 'जहाज', emoji: '🚢', color: 'bg-orange-500' },
  { char: 'झ', word: 'झंडा', emoji: '🇮🇳', color: 'bg-pink-500' },
  { char: 'ट', word: 'टमाटर', emoji: '🍅', color: 'bg-rose-500' },
  { char: 'ठ', word: 'ठप्पा', emoji: '🪵', color: 'bg-slate-500' },
  { char: 'ड', word: 'डमरू', emoji: '🪘', color: 'bg-indigo-500' },
  { char: 'ढ', word: 'ढोलक', emoji: '🥁', color: 'bg-amber-500' },
  { char: 'त', word: 'तरबूज', emoji: '🍉', color: 'bg-emerald-500' },
  { char: 'थ', word: 'थर्मस', emoji: '🍼', color: 'bg-lime-500' },
  { char: 'द', word: 'दवात', emoji: '🖋️', color: 'bg-sky-500' },
  { char: 'ध', word: 'धनुष', emoji: '🏹', color: 'bg-teal-500' },
  { char: 'न', word: 'नल', emoji: '🚰', color: 'bg-zinc-500' },
  { char: 'प', word: 'पतंग', emoji: '🪁', color: 'bg-red-400' },
  { char: 'फ', word: 'फल', emoji: '🍎', color: 'bg-green-400' },
  { char: 'ब', word: 'बत्तख', emoji: '🦆', color: 'bg-blue-400' },
  { char: 'भ', word: 'भालू', emoji: '🐻', color: 'bg-orange-400' },
  { char: 'म', word: 'मछली', emoji: '🐟', color: 'bg-cyan-400' },
  { char: 'य', word: 'यज्ञ', emoji: '🔥', color: 'bg-purple-400' },
  { char: 'र', word: 'रथ', emoji: '🎠', color: 'bg-rose-400' },
  { char: 'ल', word: 'लट्टू', emoji: '🪁', color: 'bg-yellow-400' },
  { char: 'व', word: 'वक', emoji: '🦢', color: 'bg-indigo-400' },
  { char: 'श', word: 'शलगम', emoji: '🧅', color: 'bg-emerald-400' },
  { char: 'ष', word: 'षटकोण', emoji: '💠', color: 'bg-lime-400' },
  { char: 'स', word: 'सपेरा', emoji: '🐍', color: 'bg-sky-400' },
  { char: 'ह', word: 'हाथी', emoji: '🐘', color: 'bg-slate-400' },
  { char: 'क्ष', word: 'क्षत्रिय', emoji: '⚔️', color: 'bg-zinc-400' },
  { char: 'त्र', word: 'त्रिशूल', emoji: '🔱', color: 'bg-red-300' },
  { char: 'ज्ञ', word: 'ज्ञानी', emoji: '🎓', color: 'bg-blue-300' },
];

export const HindiLearning = () => {
  const { setScreen, addCoins, hindiMode } = useAppStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [shookIdx, setShookIdx] = useState<number | null>(null);

  const DATA = (hindiMode === 'swar' || (hindiMode === 'words' && currentIndex < 13)) ? SWAR : VYANJAN;
  const current = DATA[currentIndex % DATA.length];

  const handleNext = () => {
    if (currentIndex < DATA.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      playAudio('बहुत बढ़िया! आपने पाठ पूरा कर लिया।');
      addCoins(10);
      setTimeout(() => setScreen('hindi_menu'), 2000);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(prev => prev - 1);
  };

  const playContent = () => {
    const charAudio = `${current.char}`;
    const wordAudio = `${current.char} से ${current.word}`;
    
    switch (hindiMode) {
      case 'swar':
      case 'vyanjan': playAudio(charAudio); break;
      case 'words': playAudio(wordAudio); break;
      case 'varnamala': playAudio(`यह है ${current.char}`); break;
      case 'quiz': playAudio(`${current.char} कहाँ है?`); break;
      case 'missing': playAudio(`अगला अक्षर क्या है?`); break;
      case 'matching': playAudio(`${current.char} को सही चित्र से मिलाओ`); break;
      case 'sounds': playAudio(`${current.char} की आवाज़ पहचानो`); break;
      case 'rhymes': playAudio(`अ आ इ ई, उ ऊ ऋ...`); break;
      default: playAudio(charAudio);
    }
  };

  React.useEffect(() => {
    playContent();
    if (hindiMode === 'rhymes') {
      const timer = setInterval(() => {
        setCurrentIndex(prev => (prev < DATA.length - 1 ? prev + 1 : prev));
      }, 3000);
      return () => clearInterval(timer);
    }
  }, [currentIndex, hindiMode]);

  const handleQuizAnswer = (selected: string, idx: number) => {
    if (selected === current.char || selected === current.word) {
      confetti({ particleCount: 30, spread: 40 });
      setTimeout(handleNext, 1500);
    } else {
      setShookIdx(idx);
      setTimeout(() => setShookIdx(null), 500);
    }
  };

  const renderGame = () => {
    const correctOption = DATA[currentIndex % DATA.length];
    const otherOptions = DATA
      .filter((_, i) => i !== (currentIndex % DATA.length))
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
    const options = [correctOption, ...otherOptions].sort(() => Math.random() - 0.5);

    switch (hindiMode) {
      case 'quiz':
        return (
          <div className="grid grid-cols-3 gap-6 w-full max-w-4xl px-4">
            {options.map((opt, i) => (
              <motion.button
                key={i}
                animate={shookIdx === i ? { x: [-10, 10, -10, 10, 0] } : {}}
                onClick={() => handleQuizAnswer(opt.char, i)}
                className="bg-white p-8 md:p-14 rounded-[3rem] shadow-xl text-6xl md:text-9xl font-black text-slate-700 border-8 border-slate-100 active:scale-95 transition-transform"
              >
                {opt.char}
              </motion.button>
            ))}
          </div>
        );
      case 'missing':
        const prev = DATA[currentIndex > 0 ? currentIndex - 1 : 0];
        return (
          <div className="flex flex-col items-center gap-10 w-full px-4">
            <div className="flex gap-6 text-6xl md:text-[120px] font-black text-slate-300 bg-white/50 p-10 rounded-[4rem] shadow-inner">
               <span>{prev.char}</span>
               <span className="text-app-blue underline decoration-dotted animate-pulse">?</span>
            </div>
            <div className="grid grid-cols-3 gap-6 w-full max-w-4xl">
               {options.map((opt, i) => (
                 <button key={i} onClick={() => handleQuizAnswer(opt.char, i)} className="bg-white p-6 md:p-12 rounded-[2rem] text-4xl md:text-7xl font-black shadow-lg border-4 border-slate-50 active:scale-95 transition-transform">{opt.char}</button>
               ))}
            </div>
          </div>
        );
      case 'matching':
      case 'sounds':
        return (
          <div className="flex flex-col items-center gap-10 w-full px-4">
            <div className="text-8xl md:text-[150px] font-black text-app-pink bg-white p-12 rounded-full shadow-2xl border-8 border-app-pink/20">{current.char}</div>
            <div className="grid grid-cols-3 gap-6 w-full max-w-4xl">
               {options.map((opt, i) => (
                 <button key={i} onClick={() => handleQuizAnswer(opt.char, i)} className="bg-white p-6 md:p-14 rounded-[3rem] text-6xl md:text-[120px] shadow-xl border-4 border-slate-50 active:scale-95 transition-transform">{opt.emoji}</button>
               ))}
            </div>
          </div>
        );
      case 'tracing':
        return (
          <div className="relative group">
             <h1 className="text-[150px] md:text-[300px] font-black text-slate-100 border-[10px] md:border-[20px] border-dashed border-slate-200 p-12 md:p-20 rounded-[4rem] md:rounded-[6rem] bg-white shadow-inner">
               {current.char}
             </h1>
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="text-xl md:text-4xl font-black text-app-blue/40 uppercase tracking-widest animate-pulse">लिखना सीखें!</span>
             </div>
          </div>
        );
      default:
        return (
          <div 
            onClick={playContent}
            className={`${current.color} w-full max-w-3xl md:min-h-[350px] rounded-[4rem] p-10 md:p-16 flex flex-col items-center justify-center shadow-[0_20px_0_0_rgba(0,0,0,0.1)] border-[10px] md:border-[15px] border-white cursor-pointer hover:rotate-1 transition-transform`}
          >
            <h1 className="text-[120px] md:text-[220px] leading-none font-black text-white drop-shadow-xl">{current.char}</h1>
            {hindiMode === 'words' && (
              <div className="flex items-center gap-6 md:gap-10 mt-8 md:mt-12 bg-white/20 px-8 py-4 md:px-12 md:py-6 rounded-full backdrop-blur-md shadow-lg border-2 border-white/30">
                <span className="text-5xl md:text-8xl">{current.emoji}</span>
                <span className="text-4xl md:text-7xl font-black text-white tracking-wide">{current.word}</span>
                <Volume2 className="w-10 h-10 md:w-20 md:h-20 text-white ml-2 opacity-90 animate-pulse" />
              </div>
            )}
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 relative overflow-hidden">
      <div className="flex items-center p-4 md:p-6">
        <button 
          onClick={() => setScreen('hindi_menu')}
          className="p-3 md:p-4 bg-white rounded-2xl shadow-lg active:scale-95 transition-transform border-2 md:border-4 border-slate-100"
        >
          <ArrowLeft className="w-6 h-6 md:w-8 md:h-8 text-slate-700" />
        </button>
        <div className="w-full bg-slate-200 h-3 md:h-6 rounded-full mx-6 md:mx-12 overflow-hidden shadow-inner border-2 md:border-4 border-white">
           <div 
             className="bg-app-blue h-full rounded-full transition-all duration-300 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
             style={{ width: `${((currentIndex + 1) / DATA.length) * 100}%` }}
           />
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 pb-24 md:pb-32 relative">
         <AnimatePresence mode="popLayout">
           <motion.div
             key={`${currentIndex}-${hindiMode}`}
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
          disabled={currentIndex === 0 || hindiMode === 'rhymes'}
          className={`p-4 md:p-6 rounded-[1.5rem] md:rounded-[2rem] ${currentIndex === 0 || hindiMode === 'rhymes' ? 'bg-slate-200 opacity-50' : 'bg-white shadow-[0_8px_0_0_#cbd5e1] border-2 md:border-4 border-slate-100'} active:translate-y-1 active:shadow-none transition-all hover:scale-105`}
        >
          <ChevronLeft className="w-8 h-8 md:w-12 md:h-12 text-slate-700" />
        </button>
        
        <div className="hidden md:block text-slate-400 font-black text-xl lg:text-3xl uppercase tracking-tighter opacity-40">
          {hindiMode === 'rhymes' ? 'Auto Play 🎵' : `अक्षर ${currentIndex + 1} / ${DATA.length}`}
        </div>

        <button 
          onClick={handleNext}
          disabled={hindiMode === 'rhymes'}
          className={`p-4 md:p-6 rounded-[1.5rem] md:rounded-[2rem] ${hindiMode === 'rhymes' ? 'bg-slate-200 opacity-50' : 'bg-app-blue shadow-[0_8px_0_0_#2E9DE0] border-2 md:border-4 border-white/20'} active:translate-y-1 active:shadow-none transition-all flex items-center gap-3 text-white font-black text-2xl md:text-4xl px-10 md:px-16 hover:scale-105`}
        >
          {currentIndex === DATA.length - 1 ? 'पूर्ण!' : <ChevronRight className="w-8 h-8 md:w-12 md:h-12" />}
        </button>
      </div>
    </div>
  );
};
