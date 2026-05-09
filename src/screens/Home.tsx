import { motion } from 'motion/react';
import { useAppStore } from '@/store';
import { playAudio } from '@/utils/audio';

export const Home = () => {
  const { childName, avatarId, coins, stars, setScreen, grade } = useAppStore();

  const allCategories = [
    { id: 'english', title: 'English', subtitle: grade === 'UKG' ? 'Reading' : 'A to Z', color: 'bg-app-pink', shadow: '#D64D81', emoji: '🔠', text: 'text-[#FF70A6]'},
    { id: 'hindi', title: 'हिंदी', subtitle: 'अ से अः', color: 'bg-app-blue', shadow: '#49A6C9', emoji: '🕉️', text: 'text-[#70D6FF]'},
    { id: 'math', title: 'Maths', subtitle: grade === 'UKG' ? 'Addition' : '1 to 10', color: 'bg-app-yellow', shadow: '#C9A449', emoji: '🔢', text: 'text-[#E6AF2E]'},
    { id: 'drawing', title: 'Drawing', subtitle: 'Colors & Art', color: 'bg-app-green', shadow: '#75C9A4', emoji: '🎨', text: 'text-[#2EC4B6]'},
    { id: 'animals', title: 'Animals', subtitle: 'Zoo World', color: 'bg-purple-400', shadow: '#8B5CF6', emoji: '🦁', text: 'text-purple-600'},
    { id: 'fruits', title: 'Fruits', subtitle: 'Yummy!', color: 'bg-orange-400', shadow: '#F97316', emoji: '🍎', text: 'text-orange-600'},
    { id: 'colors', title: 'Colors', subtitle: 'Rainbow', color: 'bg-cyan-400', shadow: '#06B6D4', emoji: '🌈', text: 'text-cyan-600'},
    { id: 'vegetables', title: 'Vegetables', subtitle: 'Healthy', color: 'bg-lime-400', shadow: '#84CC16', emoji: '🥦', text: 'text-lime-600'},
    { id: 'shapes', title: 'Shapes', subtitle: 'Geometry', color: 'bg-rose-400', shadow: '#F43F5E', emoji: '📐', text: 'text-rose-600'},
    { id: 'rhymes', title: 'Rhymes', subtitle: 'Sing Along', color: 'bg-indigo-400', shadow: '#6366F1', emoji: '🎵', text: 'text-indigo-600'},
  ];

  const handleCategory = (id: string) => {
    if (id === 'english') {
      playAudio(`Let's learn English!`);
      setScreen('english_menu');
    } else if (id === 'hindi') {
      playAudio(`चलो हिंदी सीखते हैं!`);
      setScreen('hindi_menu');
    } else if (id === 'math') {
      playAudio(`चलो गणित के साथ खेलते हैं!`);
      setScreen('math_menu');
    } else {
      playAudio(`${id} is coming soon!`);
    }
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-[#70D6FF] via-[#91E5F6] to-[#A5FFD6] text-app-dark relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-5%] w-[300px] h-[300px] bg-white opacity-40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-[10%] right-[10%] w-[150px] h-[150px] bg-[#FFD670] opacity-30 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-[5%] left-[15%] w-full h-[150px] bg-white opacity-20 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="flex justify-between items-center p-6 md:p-8 z-10 w-full relative">
        <div className="flex items-center gap-4 bg-white/95 p-3 md:p-4 pr-8 md:pr-10 rounded-[2.5rem] shadow-xl border-[4px] border-[#FF70A6]">
          <div className="w-16 h-16 md:w-20 md:h-20 bg-[#FFD670] rounded-full border-[4px] border-white overflow-hidden shadow-inner flex items-center justify-center">
            <span className="text-4xl md:text-5xl mt-1">
              {avatarId === 1 ? '🦁' : avatarId === 2 ? '🦊' : '🎓'}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] md:text-sm font-black uppercase tracking-widest text-[#FF70A6] leading-none mb-1">{grade} Explorer</span>
            <span className="text-xl md:text-3xl font-black text-[#4A4E69] leading-none" style={{ whiteSpace: 'nowrap' }}>नमस्ते, {childName}!</span>
          </div>
        </div>

        <div className="flex gap-3 md:gap-5">
           <div className="flex items-center bg-[#FF9770] px-5 py-2 md:px-8 md:py-4 rounded-[1.5rem] md:rounded-[2rem] border-[4px] border-white shadow-xl text-white font-black text-lg md:text-2xl justify-center transition-transform hover:scale-105 active:scale-95">
            <span className="mr-2">⭐</span> {stars}
          </div>
          <div className="flex items-center bg-[#70D6FF] px-5 py-2 md:px-8 md:py-4 rounded-[1.5rem] md:rounded-[2rem] border-[4px] border-white shadow-xl text-white font-black text-lg md:text-2xl justify-center transition-transform hover:scale-105 active:scale-95">
            <span className="mr-2">🪙</span> {coins}
          </div>
        </div>
      </header>

      <main className="flex-1 px-6 md:px-12 flex flex-col items-center justify-start gap-8 md:gap-12 z-10 mt-2 md:mt-4 overflow-y-auto pb-[140px] md:pb-[160px] no-scrollbar">
        {/* Welcome Area */}
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 bg-white/40 backdrop-blur-xl p-6 md:p-10 w-full rounded-[3rem] md:rounded-[4rem] border-4 md:border-6 border-white/60 shadow-xl max-w-5xl">
          <div className="relative">
            <div className="w-28 h-28 md:w-44 md:h-44 bg-[#FFD670] rounded-full flex items-center justify-center text-6xl md:text-8xl shadow-lg animate-bounce">
              🐘
            </div>
            <div className="absolute -top-2 -right-2 bg-white px-4 py-2 rounded-2xl shadow-md border-2 md:border-4 border-[#70D6FF] transform rotate-12">
              <span className="text-sm md:text-xl font-bold whitespace-nowrap text-[#2D3436]">I am Chintu!</span>
            </div>
          </div>
          
          <div className="flex flex-col w-full">
            <div className="bg-white p-6 md:p-10 rounded-[2.5rem] shadow-lg relative">
              <div className="hidden md:block absolute left-[-18px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[18px] border-t-transparent border-r-[25px] border-r-white border-b-[18px] border-b-transparent"></div>
              <p className="text-2xl md:text-4xl font-black text-[#2D3436] leading-tight text-center md:text-left">
                Which world shall we explore today?<br />
                <span className="text-[#FF70A6] text-xl md:text-3xl mt-2 block">आज हम क्या सीखेंगे?</span>
              </p>
            </div>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8 w-full max-w-[1400px]">
          {allCategories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: idx * 0.05, type: "spring", bounce: 0.5 }}
              onClick={() => handleCategory(cat.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95, y: 5 }}
              className={`group ${cat.color} p-1 pb-3 rounded-[32px] cursor-pointer transition-transform h-full`}
              style={{ boxShadow: `0 10px 0 0 ${cat.shadow}` }}
            >
              <div className="bg-white h-full rounded-[28px] p-6 flex flex-col items-center gap-3 text-center pointer-events-none min-h-[160px] md:min-h-[220px] justify-center">
                <div className={`w-16 h-16 md:w-24 md:h-24 ${cat.color}/10 rounded-[2rem] flex items-center justify-center text-4xl md:text-6xl group-hover:rotate-6 transition-transform`}>
                  {cat.emoji}
                </div>
                <div>
                  <h3 className={`text-lg md:text-2xl font-black ${cat.text}`}>{cat.title}</h3>
                  <p className="text-[9px] md:text-xs font-bold text-slate-500 uppercase leading-tight mt-1 opacity-80">{cat.subtitle}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Footer Navigation */}
      <footer className="fixed bottom-0 w-full h-24 md:h-32 bg-white/70 backdrop-blur-xl border-t-4 border-white/50 flex justify-center items-center gap-12 md:gap-24 z-30 px-6">
        <button className="flex flex-col items-center gap-2 group">
          <div className="w-12 h-12 md:w-16 md:h-16 bg-[#FF70A6] rounded-2xl flex items-center justify-center text-white text-2xl md:text-4xl shadow-lg border-2 border-white">
            🏠
          </div>
          <span className="text-[10px] md:text-sm font-black text-[#FF70A6] uppercase tracking-widest">Home</span>
        </button>
        
        <button className="relative -top-8 md:-top-12 transform transition-transform hover:scale-110 active:scale-95" onClick={() => playAudio('I am listening!')}>
          <div className="w-24 h-24 md:w-32 md:h-32 bg-[#70D6FF] rounded-full border-[6px] border-white shadow-2xl flex items-center justify-center text-4xl md:text-6xl text-white">
            🎤
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded-full border-2 border-[#70D6FF] shadow-md">
             <span className="text-[10px] md:text-sm font-black whitespace-nowrap text-[#2D3436]">TALK</span>
          </div>
        </button>
        
        <button 
          onClick={() => setScreen('parent_gateway')}
          className="flex flex-col items-center gap-2 hover:scale-105 active:scale-95 transition-transform"
        >
          <div className="w-12 h-12 md:w-16 md:h-16 bg-[#A088FF] rounded-2xl flex items-center justify-center text-white text-2xl md:text-4xl shadow-lg border-2 border-white">
            🔒
          </div>
          <span className="text-[10px] md:text-sm font-black text-[#A088FF] uppercase tracking-widest">Parents</span>
        </button>
      </footer>
    </div>
  );
};
