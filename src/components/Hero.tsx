import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const Hero: React.FC = () => {
  const [stage, setStage] = useState(0); // 0: Ready, 1: Set, 2: GO!

  useEffect(() => {
    const timer = setInterval(() => {
      setStage((prev) => (prev + 1) % 4);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0a] px-6 py-20">
      {/* Asphalt Texture Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
      
      {/* Drag Strip Lines */}
      <div className="absolute inset-0 flex justify-between px-20 pointer-events-none opacity-10">
        <div className="w-4 h-full bg-white skew-x-[-10deg]"></div>
        <div className="w-4 h-full bg-white skew-x-[-10deg]"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Left: The "Christmas Tree" (Starting Lights) */}
        <div className="flex flex-col gap-4 bg-[#1a1a1a] p-6 rounded-xl border-4 border-[#333] shadow-2xl">
          <div className="text-[10px] font-mono text-white/40 mb-2 text-center uppercase tracking-widest">Pre-Stage</div>
          <div className="flex gap-4">
            <div className={`w-12 h-12 rounded-full border-4 border-black ${stage >= 0 ? 'bg-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.5)]' : 'bg-gray-900'}`}></div>
            <div className={`w-12 h-12 rounded-full border-4 border-black ${stage >= 0 ? 'bg-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.5)]' : 'bg-gray-900'}`}></div>
          </div>
          <div className="h-4"></div>
          <div className="flex flex-col gap-4">
            <div className={`w-12 h-12 rounded-full border-4 border-black self-center ${stage >= 1 ? 'bg-yellow-600 shadow-[0_0_20px_rgba(202,138,4,0.5)]' : 'bg-gray-900'}`}></div>
            <div className={`w-12 h-12 rounded-full border-4 border-black self-center ${stage >= 2 ? 'bg-yellow-600 shadow-[0_0_20px_rgba(202,138,4,0.5)]' : 'bg-gray-900'}`}></div>
            <div className={`w-12 h-12 rounded-full border-4 border-black self-center ${stage >= 3 ? 'bg-green-500 shadow-[0_0_30px_rgba(34,197,94,0.8)]' : 'bg-gray-900'}`}></div>
          </div>
        </div>

        {/* Center: The Action */}
        <div className="flex-1 text-center md:text-left relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={stage}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="mb-4"
            >
              <h2 className="font-display text-4xl md:text-6xl text-[#FFD700] italic uppercase tracking-tighter">
                {stage === 0 && "PRE-STAGE..."}
                {stage === 1 && "STAGING..."}
                {stage === 2 && "READY..."}
                {stage === 3 && "BURN RUBBER!"}
              </h2>
            </motion.div>
          </AnimatePresence>

          <h1 className="font-display text-7xl md:text-[12rem] leading-none text-white italic tracking-tighter mb-8 drop-shadow-[0_10px_0_#0033A0]">
            VELOCITY<br />
            <span className="text-transparent" style={{ WebkitTextStroke: '2px white' }}>VAULT</span>
          </h1>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <div className="bg-[#FF4500] text-white font-display px-8 py-4 rounded-sm skew-x-[-12deg] hover:bg-white hover:text-[#FF4500] transition-all cursor-pointer shadow-[8px_8px_0_#0033A0]">
              ENTER THE RACE
            </div>
            <div className="border-2 border-white text-white font-display px-8 py-4 rounded-sm skew-x-[-12deg] hover:bg-[#FFD700] hover:text-[#0033A0] hover:border-[#FFD700] transition-all cursor-pointer">
              VIEW GARAGE
            </div>
          </div>
        </div>

        {/* Right: The Car with Motion Blur */}
        <div className="relative flex-1 flex justify-center items-center">
          <motion.div
            animate={stage === 3 ? {
              x: [0, 1000],
              opacity: [1, 0],
              skewX: [0, -20],
              scale: [1, 1.1]
            } : {
              x: 0,
              opacity: 1,
              y: [0, -5, 0]
            }}
            transition={stage === 3 ? { duration: 0.4, ease: "easeIn" } : { duration: 2, repeat: Infinity }}
            className="relative z-20"
          >
            <img 
              src="https://picsum.photos/seed/supercar/800/400" 
              alt="Racing Car" 
              className="w-full max-w-xl h-auto drop-shadow-[0_20px_50px_rgba(255,69,0,0.3)]"
              referrerPolicy="no-referrer"
            />
            
            {/* Speed Lines behind car */}
            <AnimatePresence>
              {stage === 3 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 -z-10"
                >
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="absolute h-[2px] bg-white/50 w-full" style={{ top: `${20 + i * 15}%`, left: '-50%' }}></div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Speedometer Widget */}
          <div className="absolute -bottom-10 -right-10 bg-[#1a1a1a] border-4 border-[#333] p-4 rounded-full w-40 h-40 flex flex-col items-center justify-center shadow-2xl z-30">
            <div className="text-[8px] font-mono text-white/40 uppercase mb-1">RPM x 1000</div>
            <motion.div 
              animate={{ rotate: stage === 3 ? 180 : [0, 45, 20, 60, 40] }}
              transition={{ duration: stage === 3 ? 0.2 : 2, repeat: stage === 3 ? 0 : Infinity }}
              className="w-1 h-16 bg-red-600 origin-bottom rounded-full mb-[-64px]"
            ></motion.div>
            <div className="font-display text-2xl text-white mt-8">
              {stage === 3 ? "MAX" : (stage + 1) * 2}
            </div>
          </div>
        </div>
      </div>

      {/* Animated Tire Marks */}
      <div className="absolute bottom-20 left-0 w-full h-40 pointer-events-none overflow-hidden opacity-20">
        <motion.div
          animate={stage === 3 ? { x: [-1000, 2000] } : {}}
          transition={{ duration: 0.5 }}
          className="w-[200%] h-full flex gap-20"
        >
          <div className="w-full h-full border-y-8 border-dashed border-white"></div>
        </motion.div>
      </div>
    </section>
  );
};
