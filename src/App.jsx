import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent, useMotionTemplate, useMotionValue, AnimatePresence } from 'framer-motion';
import { Terminal, Sparkles, ChevronRight, Gamepad2 } from 'lucide-react';

// IMPORT COMPONENTS
import { CoreProtocol, PlayerSelect } from './components/sections/ContentSections';
import { SystemDiagnostics, KeralaBlueprint, ActionCenter } from './components/sections/ExpandedContent';
import AdminTerminal from './components/terminals/AdminTerminal';
import SubmissionTerminal from './components/terminals/SubmissionTerminal';
import { PartnerModal, RoleDetailModal, MiniGame } from './components/ui/Modals';

// --- MODAL OVERLAY ---
const ModalOverlay = ({ children, onClose }) => (
  <motion.div 
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} 
    className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md h-screen w-screen"
    onClick={onClose}
  >
    <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="relative w-full max-w-2xl flex justify-center max-h-[90vh] overflow-y-auto no-scrollbar" onClick={(e) => e.stopPropagation()}>
      {children}
    </motion.div>
  </motion.div>
);

// --- SEAMLESS BACKGROUND ---
const SeamlessBackground = () => (
  <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.05] transition-opacity duration-500">
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="grid-pattern" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="1"/><circle cx="30" cy="30" r="1.5" fill="currentColor" /></pattern></defs><rect width="100%" height="100%" fill="url(#grid-pattern)" /></svg>
  </div>
);

const Section = ({ children, className }) => (
  <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ type: "spring", bounce: 0.4 }} className={`min-h-screen flex flex-col justify-center p-8 relative z-10 ${className}`}>{children}</motion.div>
);

export default function App() {
  const [activeModal, setActiveModal] = useState(null);
  
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  useMotionValueEvent(scrollY, "change", (latest) => setHidden(latest > scrollY.getPrevious() && latest > 150));
  
  let mouseX = useMotionValue(0);
  let mouseY = useMotionValue(0);

  return (
    <div 
      className="bg-slate-950 text-slate-200 min-h-screen font-mono overflow-x-hidden selection:bg-yellow-400 selection:text-black relative no-scrollbar"
      style={{ '--theme-primary': '#06b6d4', '--theme-text': '#22d3ee' }}
      onMouseMove={({ currentTarget, clientX, clientY }) => {
        let { left, top } = currentTarget.getBoundingClientRect(); mouseX.set(clientX - left); mouseY.set(clientY - top);
      }} 
    >
      {/* HIDE SCROLLBAR CSS */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <AnimatePresence>
        {activeModal === 'GAME' && <ModalOverlay onClose={() => setActiveModal(null)}><MiniGame onClose={() => setActiveModal(null)} /></ModalOverlay>}
        {activeModal === 'SUBMIT' && <ModalOverlay onClose={() => setActiveModal(null)}><SubmissionTerminal onClose={() => setActiveModal(null)} /></ModalOverlay>}
        {activeModal === 'AILOG' && <ModalOverlay onClose={() => setActiveModal(null)}><AdminTerminal onClose={() => setActiveModal(null)} /></ModalOverlay>}
        {activeModal?.startsWith('PARTNER_') && <ModalOverlay onClose={() => setActiveModal(null)}><PartnerModal type={activeModal.split('_')[1]} onClose={() => setActiveModal(null)} /></ModalOverlay>}
        {activeModal?.startsWith('ROLE_') && <ModalOverlay onClose={() => setActiveModal(null)}><RoleDetailModal roleKey={activeModal.split('_')[1]} onClose={() => setActiveModal(null)} /></ModalOverlay>}
      </AnimatePresence>

      <motion.div 
        initial={{ opacity: 0, filter: "blur(10px)" }} 
        animate={{ opacity: 1, filter: "blur(0px)" }} 
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        {/* Backgrounds */}
        <motion.div className="pointer-events-none fixed inset-0 z-0 opacity-100" style={{ background: useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(6, 182, 212, 0.15), transparent 80%)` }} />
        <SeamlessBackground />

        {/* Navbar */}
        <motion.nav variants={{ visible: { y: 0 }, hidden: { y: "-100%" } }} animate={hidden ? "hidden" : "visible"} transition={{ duration: 0.35, ease: "easeInOut" }} className="fixed top-0 w-full z-50 bg-slate-950/90 backdrop-blur-md border-b-4 border-cyan-500 p-4 flex justify-between items-center transition-colors duration-500">
          <div className="text-xl font-black tracking-tighter text-yellow-400 uppercase flex items-center gap-2 drop-shadow-[2px_2px_0px_rgba(255,255,255,0.1)]">
            <Terminal className="w-6 h-6 md:w-8 md:h-8 stroke-[3px]" /> 
            <span className="hidden md:inline">TinkerHub_OS</span>
            <span className="md:hidden">TH_OS</span>
          </div>
          <div className="flex gap-2 md:gap-4 items-center">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setActiveModal('GAME')} className="group flex items-center gap-2 px-3 py-2 md:px-4 md:py-2 rounded-lg border-2 border-purple-500 bg-purple-500/10 hover:bg-purple-500 hover:text-white transition-all">
              <Gamepad2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              <span className="font-bold text-sm hidden md:inline">PLAY GAME</span>
            </motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setActiveModal('SUBMIT')} className="hidden md:block bg-cyan-500 text-black px-6 py-2 font-black border-b-4 border-cyan-700 active:border-b-0 active:translate-y-1 transition-all rounded-lg">JOIN_CAMPAIGN</motion.button>
          </div>
        </motion.nav>

        {/* Hero Section */}
        <Section className="items-center text-center pt-32">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-8 inline-flex items-center gap-2 px-6 py-3 bg-purple-600 border-2 border-black text-white font-bold rounded-lg shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]">
            <Sparkles className="w-5 h-5 text-yellow-400" /> <span className="text-yellow-400 font-bold">SYSTEM UPDATE: KERALA 2.0</span>
          </motion.div>
          
          <motion.h1 initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, type: "spring" }} className="text-6xl md:text-9xl font-black mb-8 tracking-tighter relative z-20 leading-none text-slate-100">
            AI FOR <br/> <span className="text-cyan-400 drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] [-webkit-text-stroke:2px_black]">EVERYONE</span>
          </motion.h1>
          
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="text-xl md:text-3xl font-bold text-slate-400 max-w-3xl mb-12">
            Democratizing AI knowledge across Kerala. <br/> <span className="bg-yellow-400 text-black px-2 border-2 border-black">Be a Creator</span> not just a Consumer.
          </motion.p>
          
          <motion.button whileHover={{ scale: 1.05, rotate: 1 }} whileTap={{ scale: 0.95 }} onClick={() => setActiveModal('SUBMIT')} className="px-10 py-5 bg-pink-500 border-4 border-black text-white font-black text-2xl rounded-xl shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] hover:shadow-none transition-all flex items-center mx-auto gap-2">
            START MISSION <ChevronRight className="stroke-[4px]" />
          </motion.button>
        </Section>

        <SystemDiagnostics />
        <CoreProtocol />
        <KeralaBlueprint />
        <PlayerSelect onSelect={setActiveModal} />
        <ActionCenter />

        {/* Footer */}
        <footer className="bg-black text-white py-16 mt-20 border-t-8 border-cyan-500 transition-colors duration-500">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-black mb-8 text-cyan-400">PARTNER WITH US</h2>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {["Knowledge", "Financial", "Media", "Community"].map((role, i) => (
                <motion.button key={i} whileHover={{ scale: 1.1, rotate: -2 }} whileTap={{ scale: 0.9 }} onClick={() => setActiveModal(`PARTNER_${role}`)} className="px-6 py-3 font-bold border-2 border-white hover:bg-white hover:text-black transition-colors uppercase tracking-widest">{role} Partner</motion.button>
              ))}
            </div>
            <div className="flex flex-col items-center gap-4 text-slate-500 font-mono text-sm"><div>Powered by TinkerHub • <span className="text-yellow-400">Built with AI</span></div><button onClick={() => setActiveModal('AILOG')} className="text-xs border border-slate-700 px-3 py-1 rounded hover:bg-slate-900 hover:text-green-400 transition-colors">[ VIEW_SOURCE_LOGS ]</button></div>
          </div>
        </footer>
      </motion.div>
    </div>
  );
}