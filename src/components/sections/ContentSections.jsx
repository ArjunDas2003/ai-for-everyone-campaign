import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Hammer, Heart, Zap } from 'lucide-react';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0.4 } }
};

const Section = ({ children, className }) => (
  <motion.div 
    initial="hidden" 
    whileInView="show" 
    viewport={{ once: true, margin: "-100px" }} 
    className={`min-h-screen flex flex-col justify-center p-8 relative z-10 ${className}`}
  >
    {children}
  </motion.div>
);

export const CoreProtocol = () => (
  <Section>
    <motion.div variants={item} className="border-4 border-dashed border-slate-800 rounded-3xl p-8 md:p-12 bg-slate-900/80 backdrop-blur-sm relative">
      <div className="absolute -top-6 -right-6 bg-yellow-400 border-4 border-black p-4 rounded-full rotate-12"><Brain className="w-8 h-8 text-black" /></div>
      <div className="text-center mb-12">
        <h2 className="text-5xl font-black text-white mb-4 uppercase">Core Protocol</h2>
        <p className="text-slate-400 text-xl font-bold">Head • Hand • Heart</p>
      </div>
      <motion.div variants={container} className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: Brain, title: "HEAD", desc: "Understand how AI works.", color: "bg-pink-500" },
          { icon: Hammer, title: "HAND", desc: "Build projects & solve problems.", color: "bg-cyan-500" },
          { icon: Heart, title: "HEART", desc: "Mentor others & share knowledge.", color: "bg-yellow-500" }
        ].map((card, index) => (
          <motion.div key={index} variants={item} whileHover={{ y: -10 }} className="p-8 bg-slate-800 border-4 border-black rounded-2xl relative shadow-[8px_8px_0px_0px_rgba(0,0,0,0.5)]">
            <div className={`w-16 h-16 ${card.color} border-4 border-black rounded-xl flex items-center justify-center mb-6 absolute -top-8 left-6`}><card.icon className="w-8 h-8 text-black stroke-[3px]" /></div>
            <h3 className="text-3xl font-black mb-3 mt-4 text-white">{card.title}</h3>
            <p className="text-slate-300 font-bold">{card.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  </Section>
);

export const PlayerSelect = ({ onSelect }) => (
  <Section>
    <motion.div variants={item} className="text-center mb-16">
      <h2 className="text-5xl font-black mb-4 uppercase text-white">Select Player</h2>
      <div className="flex justify-center gap-2"><span className="w-4 h-4 bg-red-500 rounded-full animate-bounce border-2 border-black"></span><span className="w-4 h-4 bg-yellow-500 rounded-full animate-bounce delay-100 border-2 border-black"></span><span className="w-4 h-4 bg-green-500 rounded-full animate-bounce delay-200 border-2 border-black"></span></div>
    </motion.div>
    
    <motion.div variants={container} className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto w-full">
      {/* Card 1 */}
      <motion.div variants={item} whileHover={{ scale: 1.05 }} className="bg-white text-black p-2 rounded-2xl border-4 border-slate-600 shadow-xl cursor-pointer" onClick={() => onSelect('ROLE_KuttyMakers')}>
        <div className="bg-slate-50 h-full rounded-xl border-2 border-dashed border-slate-300 p-6 flex flex-col">
          <div className="text-xs font-black bg-cyan-400 w-fit px-2 py-1 mb-4 border-2 border-black">LVL 1</div>
          <h3 className="text-3xl font-black mb-2">KuttyMakers</h3>
          <p className="font-bold text-slate-600 mb-4">Ages 10-17</p>
          <p className="text-sm font-medium mb-6">Curiosity & Pattern Recognition.</p>
          <div className="mt-auto pt-4 border-t-2 border-slate-300"><button className="w-full py-2 font-black text-cyan-700 uppercase hover:bg-cyan-100 rounded border-2 border-transparent hover:border-cyan-200 transition-colors">DECRYPT FILE</button></div>
        </div>
      </motion.div>

      {/* Card 2 */}
      <motion.div variants={item} whileHover={{ scale: 1.05, rotate: 1 }} className="bg-purple-600 text-white p-2 rounded-2xl border-4 border-black shadow-[10px_10px_0px_0px_rgba(255,255,255,1)] cursor-pointer" onClick={() => onSelect('ROLE_YoungMakers')}>
        <div className="bg-purple-700 h-full rounded-xl border-2 border-dashed border-purple-400 p-6 flex flex-col relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-20"><Zap className="w-24 h-24 rotate-12"/></div>
          <div className="text-xs font-black bg-yellow-400 text-black w-fit px-2 py-1 mb-4 border-2 border-black">LVL 2 • PRO</div>
          <h3 className="text-3xl font-black mb-2">Young Makers</h3>
          <p className="font-bold text-purple-200 mb-4">College & Pros</p>
          <p className="text-sm font-medium mb-6 relative z-10">Hackathons & GenAI apps.</p>
          <div className="mt-auto pt-4 border-t-2 border-purple-400"><button className="w-full py-2 font-black text-white uppercase bg-black hover:bg-gray-900 rounded border-2 border-transparent hover:border-yellow-400 transition-colors">DECRYPT FILE</button></div>
        </div>
      </motion.div>

      {/* Card 3 */}
      <motion.div variants={item} whileHover={{ scale: 1.05 }} className="bg-white text-black p-2 rounded-2xl border-4 border-slate-600 shadow-xl cursor-pointer" onClick={() => onSelect('ROLE_Friends')}>
        <div className="bg-slate-50 h-full rounded-xl border-2 border-dashed border-slate-300 p-6 flex flex-col">
          <div className="text-xs font-black bg-green-400 w-fit px-2 py-1 mb-4 border-2 border-black">LVL 3</div>
          <h3 className="text-3xl font-black mb-2">Friends</h3>
          <p className="font-bold text-slate-600 mb-4">Community</p>
          <p className="text-sm font-medium mb-6">Spot deepfakes & awareness.</p>
          <div className="mt-auto pt-4 border-t-2 border-slate-300"><button className="w-full py-2 font-black text-green-700 uppercase hover:bg-green-100 rounded border-2 border-transparent hover:border-green-200 transition-colors">DECRYPT FILE</button></div>
        </div>
      </motion.div>
    </motion.div>
  </Section>
);