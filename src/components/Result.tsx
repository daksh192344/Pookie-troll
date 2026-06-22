import { motion, AnimatePresence } from "motion/react";
import { Sparkles, RefreshCw, Volume2, Cat } from "lucide-react";
import { useState } from "react";
import { ROASTS, CAT_GIFS } from "../constants";

export default function Result() {
  const [currentRoast, setCurrentRoast] = useState(ROASTS[0]);
  const [isDancing, setIsDancing] = useState(false);

  const generateNewRoast = () => {
    const available = ROASTS.filter(r => r !== currentRoast);
    const random = available[Math.floor(Math.random() * available.length)];
    setCurrentRoast(random);
  };

  const playAlertSound = () => {
    // We can't really play sound easily in some builds without user interaction,
    // but we can simulate the 'Alert' with a visual shake and flash.
    setIsDancing(true);
    setTimeout(() => setIsDancing(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
      animate={{ 
        opacity: 1, 
        scale: 1, 
        rotate: 0,
        x: isDancing ? [0, -10, 10, -10, 10, 0] : 0
      }}
      className="flex flex-col items-center p-6 bg-pink-50 rounded-[2.5rem] border-8 border-pink-300 shadow-[20px_20px_0px_#f472b6] max-w-lg w-full overflow-hidden relative"
    >
      {/* Decorative Confetti-like bits */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: [0, 500], 
              rotate: [0, 360],
              x: Math.random() * 400 - 200
            }}
            transition={{ 
              duration: Math.random() * 2 + 2, 
              repeat: Infinity, 
              ease: "linear",
              delay: i * 0.5
            }}
            className="absolute -top-10 text-2xl"
            style={{ left: `${Math.random() * 100}%` }}
          >
            {["✨", "💖", "🌸", "🎀", "🍭"][i % 5]}
          </motion.div>
        ))}
      </div>

      <div className="bg-pink-600 text-white px-6 py-2 rounded-full font-black text-xl mb-4 transform -rotate-2 shadow-lg flex items-center gap-2">
        <Sparkles className="w-5 h-5 fill-current" />
        REPORT READY!
      </div>

      <div className="relative group mb-6">
        <div className="absolute -inset-2 bg-gradient-to-r from-pink-400 via-purple-500 to-pink-500 rounded-2xl blur-sm opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-gradient-x" />
        <div className="relative bg-white p-2 rounded-2xl shadow-xl overflow-hidden aspect-video w-full max-w-xs flex items-center justify-center">
          <img 
            src={isDancing ? CAT_GIFS[0] : CAT_GIFS[2]} 
            alt="Pookie Cat" 
            className="w-full h-full object-cover rounded-xl"
          />
        </div>
      </div>

      <div className="text-center space-y-4 mb-8 relative z-10 w-full px-4">
        <h3 className="text-4xl font-black text-pink-600 tracking-tighter uppercase italic leading-none drop-shadow-sm">
          ✅ 99.9% Certified <br/>
          <span className="text-pink-800 underline decoration-wavy decoration-pink-300">Laungi Cat</span>
        </h3>
        
        <div className="bg-pink-100 p-4 border-l-4 border-pink-500 rounded-r-xl italic text-pink-800 font-bold min-h-[80px] flex items-center justify-center text-lg shadow-inner">
          <AnimatePresence mode="wait">
            <motion.p
              key={currentRoast}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              "{currentRoast}"
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full">
        <button 
          onClick={generateNewRoast}
          className="flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white font-black py-4 px-4 rounded-2xl shadow-[4px_4px_0px_#312e81] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all uppercase tracking-tighter text-sm"
        >
          <RefreshCw className="w-5 h-5" />
          MOAR ROASTS
        </button>
        
        <button 
          onClick={playAlertSound}
          className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white font-black py-4 px-4 rounded-2xl shadow-[4px_4px_0px_#7f1d1d] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all uppercase tracking-tighter text-sm"
        >
          <Volume2 className="w-5 h-5" />
          POOKIE ALERT
        </button>
      </div>

      <div className="mt-8 pt-6 border-t border-pink-200 w-full flex justify-between items-center opacity-70 italic text-xs font-bold text-pink-400">
        <div className="flex items-center gap-1 uppercase tracking-widest">
          <Cat className="w-4 h-4" />
          Shemdi OS v4.2.0
        </div>
        <div>Cousin Detection Enabled</div>
      </div>
    </motion.div>
  );
}
