import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Users, MapPin, Box, Unlock, ShieldAlert } from 'lucide-react';
import { CHALLENGE_DATA, KERALA_GOALS, ACTION_ITEMS } from '../../data/content';

// --- SLOWED DOWN ANIMATION VARIANTS ---
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { 
      staggerChildren: 0.3, // Slower stagger (was 0.15)
      delayChildren: 0.2 
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: { 
      type: "spring", 
      bounce: 0.3, 
      duration: 1.2 // Slower float up
    } 
  }
};

const Section = ({ children }) => (
  <motion.div 
    initial="hidden" 
    whileInView="show" 
    viewport={{ once: true, margin: "-100px" }} 
    className="min-h-screen flex flex-col justify-center p-8 relative z-10"
  >
    {children}
  </motion.div>
);

// --- SECTION 1: THE CHALLENGE ---
export const SystemDiagnostics = () => (
  <Section>
    <div className="max-w-6xl mx-auto w-full">
      <motion.div variants={item} className="flex items-center gap-4 mb-8 border-b-4 border-red-500 pb-4">
        <AlertTriangle className="w-10 h-10 text-red-500 animate-pulse" />
        <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">
          SYSTEM <span className="text-red-500">DIAGNOSTICS</span>
        </h2>
      </motion.div>

      <motion.div variants={container} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CHALLENGE_DATA.map((data, i) => (
          <motion.div 
            key={i} 
            variants={item} 
            whileHover={{ scale: 1.02 }} 
            className="bg-slate-900 border-4 border-red-500/50 p-6 rounded-xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 bg-red-500 text-black font-mono text-xs px-2 py-1 font-bold">
              {data.id}
            </div>
            <ShieldAlert className="w-12 h-12 text-red-500 mb-4 opacity-80 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-black text-white mb-2 font-mono">{data.title}</h3>
            <p className="text-slate-400 font-mono text-sm leading-relaxed">
              > {data.desc}
            </p>
            <div className="mt-4 h-1 w-full bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-red-500 w-2/3 animate-pulse"></div>
            </div>
          </motion.div>
        ))}
      </motion.div>
      
      {/* RESTORED MISSING CONTENT */}
      <motion.div variants={item} className="mt-8 p-4 bg-red-500/10 border border-red-500 rounded-lg text-center">
        <p className="text-red-400 font-mono text-sm uppercase">
          ** CRITICAL UPDATE REQUIRED: AI LITERACY PATCH v1.0 **
        </p>
      </motion.div>
    </div>
  </Section>
);

// --- SECTION 2: THE BLUEPRINT ---
export const KeralaBlueprint = () => (
  <Section>
    <motion.div 
      variants={item} 
      className="max-w-6xl mx-auto w-full bg-cyan-900/20 border-4 border-cyan-500 p-8 rounded-3xl relative"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#22d3ee 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
      
      <div className="relative z-10 text-center">
        <div className="inline-block bg-cyan-500 text-black font-black px-4 py-1 rounded mb-6 text-sm uppercase tracking-widest">
          Blueprint: Kerala 2.0
        </div>
        <h2 className="text-4xl md:text-6xl font-black text-white mb-12 leading-none">
          GLOBAL MODEL FOR <br/>
          <span className="text-cyan-400">RESPONSIBLE AI</span>
        </h2>

        <motion.div variants={container} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {KERALA_GOALS.map((goal, i) => (
            <motion.div 
              key={i} 
              variants={item} 
              whileHover={{ y: -5 }} 
              className="bg-slate-950 p-6 rounded-2xl border-2 border-cyan-500/30 hover:border-cyan-400 transition-colors"
            >
              <div className="text-slate-500 font-mono text-xs mb-2">{goal.label}</div>
              <div className="text-4xl font-black text-white mb-2">{goal.value}</div>
              <div className="text-cyan-400 font-bold text-sm">{goal.desc}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* RESTORED MISSING CONTENT */}
        <motion.p variants={item} className="mt-12 text-slate-300 max-w-2xl mx-auto text-lg font-medium leading-relaxed">
          "As Kerala pioneered digital literacy before, we can position ourselves as a global model for AI education rooted in social responsibility."
        </motion.p>
      </div>
    </motion.div>
  </Section>
);

// --- SECTION 3: ACTION CENTER ---
export const ActionCenter = () => (
  <Section>
    <div className="max-w-6xl mx-auto w-full">
      <motion.div variants={item} className="text-center mb-12">
        <h2 className="text-5xl font-black text-white mb-4 uppercase">Command Center</h2>
        <p className="text-slate-400 text-xl">Initialize Participation Protocol</p>
      </motion.div>

      <motion.div variants={container} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {ACTION_ITEMS.map((action, i) => {
          const icons = { map: MapPin, user: Users, box: Box, unlock: Unlock };
          const Icon = icons[action.icon];
          
          return (
            <motion.button 
              key={i} 
              variants={item} 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }} 
              className="group bg-slate-800 hover:bg-yellow-400 hover:text-black border-4 border-black p-6 rounded-xl text-left transition-all duration-300 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,1)]"
            >
              <div className="bg-black text-white w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black mb-2 uppercase">{action.title.replace('_', ' ')}</h3>
              <p className="text-sm text-slate-400 group-hover:text-black font-medium">
                {action.desc}
              </p>
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  </Section>
);