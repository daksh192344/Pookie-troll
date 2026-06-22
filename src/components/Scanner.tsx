import { motion } from "motion/react";
import { Search, ShieldAlert } from "lucide-react";
import { useEffect, useState } from "react";

interface ScannerProps {
  onComplete: () => void;
}

export default function Scanner({ onComplete }: ScannerProps) {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Initializing System...");

  useEffect(() => {
    const messages = [
      "Accessing Shemdi Satellite...",
      "Scanning pookie energy fields...",
      "Detecting snack consumption history...",
      "Calibrating laungi cat sensors...",
      "Analyzing cute but toxic traits...",
      "Finalizing pookie report..."
    ];

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 800);
          return 100;
        }
        
        // Update message based on progress
        const msgIndex = Math.floor((prev / 100) * messages.length);
        if (messages[msgIndex]) setStatus(messages[msgIndex]);
        
        return prev + Math.random() * 5;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center p-8 bg-white/20 backdrop-blur-lg rounded-3xl border-4 border-pink-400 shadow-[0_0_50px_rgba(244,114,182,0.5)] max-w-md w-full"
    >
      <div className="relative mb-8">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-4 border-4 border-dashed border-pink-500 rounded-full"
        />
        <div className="bg-pink-500 p-6 rounded-full shadow-lg relative z-10">
          <Search className="w-12 h-12 text-white" />
        </div>
      </div>

      <motion.div 
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 1, repeat: Infinity }}
        className="flex items-center gap-2 mb-6 bg-red-100 text-red-600 px-4 py-2 rounded-full font-bold text-sm uppercase tracking-wider animate-pulse"
      >
        <ShieldAlert className="w-4 h-4" />
        Shemdi Detection Active
      </motion.div>

      <h2 className="text-2xl font-black text-pink-600 mb-8 text-center italic uppercase leading-none">
        Scanning Pookie...
      </h2>

      <div className="w-full bg-pink-100 rounded-full h-8 p-1 border-2 border-pink-300 relative overflow-hidden mb-4">
        <motion.div 
          className="bg-gradient-to-r from-pink-400 to-pink-600 h-full rounded-full"
          initial={{ width: "0%" }}
          animate={{ width: `${progress}%` }}
        />
        <div className="absolute inset-0 flex items-center justify-center font-black text-pink-900 text-sm drop-shadow-sm">
          {Math.floor(progress)}%
        </div>
      </div>

      <p className="text-pink-700 font-medium text-sm animate-bounce">
        {status}
      </p>

      <div className="mt-8 flex gap-2">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1, delay: i * 0.3, repeat: Infinity }}
            className="w-3 h-3 bg-pink-400 rounded-full"
          />
        ))}
      </div>
    </motion.div>
  );
}
