import { useState } from "react";
import Scanner from "./components/Scanner";
import Result from "./components/Result";
import { motion, AnimatePresence } from "motion/react";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

type AppState = "IDLE" | "SCANNING" | "RESULT";

export default function App() {
  const [state, setState] = useState<AppState>("IDLE");

  return (
    <div className="min-h-screen bg-pink-200 flex items-center justify-center p-4 selection:bg-pink-400 selection:text-white font-sans overflow-hidden">
      {/* Dynamic Background Patterns */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute top-10 left-10 w-20 h-20 bg-pink-400 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-400 rounded-full blur-3xl animate-pulse delay-700" />
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-blue-300 rounded-full blur-2xl animate-pulse delay-1000" />
      </div>

      <AnimatePresence mode="wait">
        {state === "IDLE" && (
          <motion.div
            key="idle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center justify-center text-center p-8 bg-white border-8 border-pink-400 rounded-[3rem] shadow-[15px_15px_0px_#f472b6] max-w-md w-full relative"
          >
            <div className="absolute -top-12 bg-pink-500 text-white p-6 rounded-full border-8 border-white shadow-lg">
              <motion.span 
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                className="text-4xl block"
              >
                🎀
              </motion.span>
            </div>
            
            <h1 className="text-5xl font-black text-pink-600 tracking-tighter uppercase italic mb-4 mt-8">
              Pookie <br/> Detecter
            </h1>
            
            <p className="text-pink-800 font-medium mb-8 leading-tight italic">
              "Is your cousin actually a 100% certified shemdi? <br/> Let's find out."
            </p>

            <button
              onClick={() => setState("SCANNING")}
              className="w-full bg-pink-500 hover:bg-pink-600 text-white font-black py-4 px-8 rounded-3xl text-2xl shadow-[0_10px_0px_#db2777] active:translate-y-[4px] active:shadow-[0_6px_0px_#db2777] transition-all transform hover:scale-105 active:scale-95 group uppercase tracking-widest relative overflow-hidden"
            >
              <span className="relative z-10">Start Scan</span>
              <motion.div 
                className="absolute inset-0 bg-white/20"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.5 }}
              />
            </button>
            
            <div className="mt-8 flex items-center gap-2 opacity-30 font-black text-xs uppercase tracking-widest text-pink-400">
              <div className="w-2 h-2 bg-pink-400 rounded-full animate-ping" />
              Satellite Connection Secure
            </div>
          </motion.div>
        )}

        {state === "SCANNING" && (
          <div key="scanning" className="relative z-10 w-full flex justify-center">
            <Scanner onComplete={() => setState("RESULT")} />
          </div>
        )}

        {state === "RESULT" && (
          <div key="result" className="relative z-10 w-full flex justify-center">
            <Result />
          </div>
        )}
      </AnimatePresence>

      {/* Floating Bottom Badge */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 opacity-40 text-[10px] font-black uppercase tracking-[0.3em] text-pink-900 pointer-events-none">
        Developed by Shemdi Detection Labs™
      </div>
    </div>
  );
}
