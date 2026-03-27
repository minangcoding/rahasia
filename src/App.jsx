import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Heart, Terminal, Cpu, Binary, Sparkles, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';

const App = () => {
  const handleDeploy = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-200 selection:bg-blue-500/30 font-sans overflow-x-hidden relative">
      
      {/* Background Glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 rounded-full blur-[120px]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex justify-between items-center p-8 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 font-mono text-blue-400 font-bold text-xl"
        >
          <Code2 size={28} />
          <span>CS20</span>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-[10px] md:text-xs font-mono text-slate-500 border border-slate-800 px-3 py-1 rounded-full bg-slate-900/50 flex items-center gap-2"
        >
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          Bahagia Selalu
        </motion.div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-10 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Kolom Kiri: Pesan & Code */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono mb-6">
              <Zap size={14} />
              <span>Happy Wedding</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-black leading-tight tracking-tighter mb-6 italic">
              HAPPY <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">WEDDING</span>
            </h1>
            
            <p className="text-slate-400 text-lg mb-10 max-w-lg leading-relaxed font-light">
              Kepada <span className="text-white font-bold tracking-wide">Bu Jati & Suami</span>, <br />
              Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fii khair. Selamat menempuh hidup baru, Ibu Jati & Suami. Semoga Allah SWT senantiasa melimpahkan rahmat-Nya, menjadikan keluarga yang sakinah, mawaddah, wa rahmah, serta penuh keberkahan hingga ke Jannah. 
            </p>

            {/* Code Card */}
            <div className="relative group max-w-md">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative bg-[#111113] border border-white/5 p-6 rounded-2xl shadow-2xl font-mono text-[13px] leading-relaxed">
                <div className="flex gap-1.5 mb-6">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                  <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                </div>
                <div className="space-y-1 text-slate-300">
                  <p><span className="text-pink-500">const</span> <span className="text-blue-400">Marriage</span> = (soul1, soul2) =&gt; {"{"}</p>
                  <p className="pl-4"><span className="text-pink-500">return</span> {"{"}</p>
                  <p className="pl-8 text-indigo-300 italic">// Lifetime commitment logic</p>
                  <p className="pl-8">status: <span className="text-orange-300">'FOREVER'</span>,</p>
                  <p className="pl-8">happiness: <span className="text-orange-300">Infinity</span>,</p>
                  <p className="pl-8">bugs: <span className="text-orange-300">undefined</span></p>
                  <p className="pl-4">{"}"};</p>
                  <p>{"}"};</p>
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDeploy}
              className="mt-10 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-4 px-10 rounded-xl flex items-center gap-3 shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-all cursor-pointer border border-white/10"
            >
              <Sparkles size={20} />
              Run Celebration
            </motion.button>
          </motion.div>

          {/* Kolom Kanan: Foto (Ini yang tadi error, sekarang sudah diperbaiki) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden border-8 border-white/5 shadow-[0_0_50px_rgba(0,0,0,0.5)] aspect-[4/5] group">
              <img 
                src="/bu_jati.jpeg" 
                alt="Wedding" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                {/* <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10">
                  <p className="text-[10px] font-mono text-blue-300 mb-1">PROPERTIES</p>
                  <p className="text-sm font-bold text-white tracking-widest uppercase">Best Couple 2026</p>
                </div> */}
                <Heart className="text-red-500 fill-red-500 mb-2 animate-bounce" size={24} />
              </div>
            </div>

            <div className="absolute -bottom-10 -left-10 text-white/5 font-mono text-[180px] leading-none select-none pointer-events-none z-0">
              01
            </div>
          </motion.div>

        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-12 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-8 text-slate-500 font-mono text-xs">
          <div className="flex items-center gap-3">
            <Cpu size={16} className="text-blue-500" />
            <span>RENDERED WITH LOVE BY CS20</span>
          </div>
          <div className="flex gap-8">
            <span className="hover:text-white cursor-pointer"></span>
            <span className="hover:text-white cursor-pointer"></span>
            <span className="hover:text-white cursor-pointer"></span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;