import React, { useState, useEffect, useRef } from 'react';
import { X, RotateCcw, FileCode, Gamepad2, Brain, Bug, Play, Trophy, Grid, Activity } from 'lucide-react';
import { PARTNER_DATA, ROLE_DATA } from '../../data/content';

// --- PARTNER MODAL ---
export const PartnerModal = ({ type, onClose }) => {
  const data = PARTNER_DATA[type];
  const Icon = data.icon;
  return (
    <div className="bg-white dark:bg-slate-900 border-4 border-black dark:border-slate-600 rounded-3xl overflow-hidden relative max-w-md mx-auto w-full">
      <div className={`h-24 ${data.color} relative overflow-hidden`}>
        <Icon className="absolute -bottom-6 -right-6 w-32 h-32 text-black/10 rotate-12" />
        <button onClick={onClose} className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 p-2 rounded-full text-white transition-colors"><X className="w-6 h-6" /></button>
      </div>
      <div className="p-8">
        <h3 className="text-3xl font-black uppercase mb-6 text-slate-900 dark:text-white flex items-center gap-3"><Icon className="w-8 h-8" /> {data.title}</h3>
        <div className="grid gap-6 mb-8">
          {data.content.map((item, i) => (
            <div key={i} className="bg-slate-100 dark:bg-slate-800 p-4 rounded-xl border-l-4 border-black dark:border-slate-500">
              <h4 className="font-bold text-lg mb-1 text-black dark:text-slate-200">{item.label}</h4>
              <p className="text-slate-700 dark:text-slate-400 text-sm leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
        <a href={`mailto:partner@tinkerhub.org?subject=Interest in ${data.title}`} className="block w-full text-center bg-black dark:bg-white text-white dark:text-black font-black py-4 rounded-xl text-lg hover:scale-[1.02] transition-transform">SEND SIGNAL</a>
      </div>
    </div>
  );
};

// --- ROLE DETAIL MODAL ---
export const RoleDetailModal = ({ roleKey, onClose }) => {
  const data = ROLE_DATA[roleKey];
  const colorClass = data.color === 'cyan' ? 'text-cyan-500' : data.color === 'purple' ? 'text-purple-500' : 'text-green-500';
  const bgClass = data.color === 'cyan' ? 'bg-cyan-500' : data.color === 'purple' ? 'bg-purple-500' : 'bg-green-500';

  return (
    <div className="bg-slate-950 border-2 border-slate-700 rounded-2xl overflow-hidden flex flex-col md:flex-row max-w-4xl w-full">
      <div className={`${bgClass} p-8 md:w-1/3 flex flex-col justify-between relative overflow-hidden`}>
        <div className="relative z-10">
           <div className="text-black font-black text-6xl opacity-20 absolute -top-4 -left-4">0{roleKey === 'KuttyMakers' ? 1 : roleKey === 'YoungMakers' ? 2 : 3}</div>
           <h3 className="text-3xl font-black text-black mt-8 mb-2 uppercase">{data.title}</h3>
           <div className="inline-block bg-black text-white px-3 py-1 font-mono text-xs font-bold rounded">{data.age}</div>
        </div>
        <FileCode className="absolute bottom-4 right-4 w-32 h-32 text-black/10" />
      </div>
      <div className="p-8 md:w-2/3 text-slate-300">
        <div className="mb-6"><h4 className={`text-sm font-bold uppercase tracking-widest mb-2 ${colorClass}`}>The Mission (Why)</h4><p className="text-lg leading-relaxed">{data.why}</p></div>
        <div className="mb-6"><h4 className={`text-sm font-bold uppercase tracking-widest mb-2 ${colorClass}`}>Tactics (How)</h4><p className="text-slate-400">{data.how}</p></div>
        <div><h4 className={`text-sm font-bold uppercase tracking-widest mb-3 ${colorClass}`}>Weaponry (Tools)</h4><div className="flex flex-wrap gap-2">{data.tools.map((t, i) => <span key={i} className="px-3 py-1 bg-slate-900 border border-slate-700 rounded-full text-xs font-mono">{t}</span>)}</div></div>
        <button onClick={onClose} className="mt-8 text-sm text-slate-500 hover:text-white flex items-center gap-1"><RotateCcw className="w-3 h-3" /> ENCRYPT FILE</button>
      </div>
    </div>
  );
};

// --- GAME 1: NEURAL LINK (Reaction) ---
const NeuralLinkGame = ({ onClose }) => {
  const [gameState, setGameState] = useState('START'); 
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => parseInt(localStorage.getItem('tinkerhub_neural_high') || '0'));
  const [grid, setGrid] = useState(Array(9).fill(null)); 
  const timerRef = useRef(null);

  useEffect(() => {
    if (gameState === 'PLAYING') {
      const spawnItem = () => {
        setGrid(Array(9).fill(null));
        const randomSlot = Math.floor(Math.random() * 9);
        const isBug = Math.random() < 0.2; // 20% chance of Bug
        const newItem = isBug ? 'BUG' : 'DATA';
        setGrid(prev => { const newGrid = [...prev]; newGrid[randomSlot] = newItem; return newGrid; });
        
        // Speed increases as score goes up
        const newSpeed = Math.max(400, 1000 - (score * 20));
        timerRef.current = setTimeout(spawnItem, newSpeed);
      };
      spawnItem();
    }
    return () => clearTimeout(timerRef.current);
  }, [gameState, score]);

  const handleTap = (index, type) => {
    if (gameState !== 'PLAYING') return;
    if (type === 'BUG') { 
      setGameState('GAMEOVER');
      if (score > highScore) { setHighScore(score); localStorage.setItem('tinkerhub_neural_high', score.toString()); }
    } 
    else if (type === 'DATA') { 
      setScore(s => s + 10); clearTimeout(timerRef.current); setGrid(Array(9).fill(null)); setTimeout(() => { /* Reset loop */ }, 50); 
    }
  };

  return (
    <div className="bg-white border-4 border-black rounded-3xl p-6 max-w-sm w-full relative shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
      <button onClick={onClose} className="absolute -top-4 -right-4 bg-red-500 text-white border-4 border-black p-2 rounded-xl hover:scale-110 transition-transform shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-50"><X className="w-6 h-6 stroke-[3px]" /></button>
      
      <div className="text-center mb-6">
        <h3 className="text-3xl font-black text-black uppercase tracking-tighter flex items-center justify-center gap-2"><Gamepad2 className="w-8 h-8 text-black fill-yellow-400" /> Neural Link</h3>
        <div className="flex justify-center gap-4 mt-2 text-xs font-bold text-black">
           <span className="bg-cyan-100 px-2 py-1 border border-black rounded">SCORE: {score}</span>
           <span className="bg-yellow-100 px-2 py-1 border border-black rounded flex items-center gap-1"><Trophy className="w-3 h-3" /> BEST: {highScore}</span>
        </div>
      </div>

      <div className="aspect-square bg-slate-100 rounded-xl p-2 grid grid-cols-3 gap-2 border-4 border-black mb-6 shadow-inner relative overflow-hidden">
        {gameState === 'GAMEOVER' && (
          <div className="absolute inset-0 z-20 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center text-white animate-in fade-in duration-200">
            <div className="text-red-500 font-black text-4xl mb-2 drop-shadow-[2px_2px_0px_white]">CRASHED!</div>
            <div className="text-center space-y-1 mb-6">
              <div className="text-slate-300 text-sm font-mono">SESSION SCORE</div>
              <div className="text-3xl font-black text-yellow-400">{score}</div>
            </div>
          </div>
        )}
        {grid.map((item, i) => (
          <button key={i} onMouseDown={() => item && handleTap(i, item)} className={`rounded-lg relative overflow-hidden transition-all duration-75 border-2 border-transparent ${!item ? 'bg-white border-slate-200' : ''} ${item === 'DATA' ? 'bg-cyan-400 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none' : ''} ${item === 'BUG' ? 'bg-red-500 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : ''}`}>
            {item === 'DATA' && <Brain className="w-8 h-8 text-black absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 fill-white" />}
            {item === 'BUG' && <Bug className="w-8 h-8 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 fill-black" />}
          </button>
        ))}
      </div>

      <div className="text-center h-16 flex flex-col justify-center">
        {gameState === 'START' && <button onClick={() => { setScore(0); setGameState('PLAYING'); }} className="bg-pink-500 text-white w-full py-3 rounded-xl font-black text-xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none transition-all flex items-center justify-center gap-2"><Play className="w-6 h-6 fill-white" /> START GAME</button>}
        {gameState === 'PLAYING' && <div className="text-sm font-bold text-black animate-pulse">TAP BLUE • AVOID RED</div>}
        {gameState === 'GAMEOVER' && <button onClick={() => { setScore(0); setGameState('PLAYING'); }} className="bg-yellow-400 text-black w-full py-3 rounded-xl font-black text-xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none transition-all flex items-center justify-center gap-2"><RotateCcw className="w-6 h-6" /> TRY AGAIN</button>}
      </div>
    </div>
  );
};

// --- GAME 2: PATTERN DECRYPTOR (Memory / Simon Says) ---
const PatternDecryptorGame = ({ onClose }) => {
  const [gameState, setGameState] = useState('START'); // START, SHOWING, INPUT, GAMEOVER
  const [sequence, setSequence] = useState([]);
  const [userStep, setUserStep] = useState(0);
  const [highScore, setHighScore] = useState(() => parseInt(localStorage.getItem('tinkerhub_pattern_high') || '0'));
  const [activeLight, setActiveLight] = useState(null);

  const COLORS = ['bg-cyan-400', 'bg-pink-500', 'bg-yellow-400', 'bg-green-500'];

  useEffect(() => {
    if (gameState === 'SHOWING') {
      let i = 0;
      const interval = setInterval(() => {
        if (i >= sequence.length) {
          clearInterval(interval);
          setGameState('INPUT');
          setActiveLight(null);
          return;
        }
        setActiveLight(sequence[i]);
        setTimeout(() => setActiveLight(null), 400); // Light off
        i++;
      }, 800); // Playback speed
      return () => clearInterval(interval);
    }
  }, [gameState, sequence]);

  const startGame = () => {
    // Generate the first random step
    const firstStep = Math.floor(Math.random() * 4);
    setSequence([firstStep]);
    setUserStep(0);
    setGameState('SHOWING');
  };

  const handlePadClick = (index) => {
    if (gameState !== 'INPUT') return;

    // Visual Feedback
    setActiveLight(index);
    setTimeout(() => setActiveLight(null), 200);

    if (index === sequence[userStep]) {
      // Correct Step
      if (userStep + 1 === sequence.length) {
        // Level Complete: Add NEW RANDOM STEP
        const nextStep = Math.floor(Math.random() * 4);
        setSequence(prev => [...prev, nextStep]);
        setUserStep(0);
        
        // Delay before showing next sequence
        setTimeout(() => setGameState('SHOWING'), 800);
      } else {
        // Continue current sequence
        setUserStep(u => u + 1);
      }
    } else {
      // Wrong Step
      if (sequence.length - 1 > highScore) {
        setHighScore(sequence.length - 1);
        localStorage.setItem('tinkerhub_pattern_high', (sequence.length - 1).toString());
      }
      setGameState('GAMEOVER');
    }
  };

  return (
    <div className="bg-white border-4 border-black rounded-3xl p-6 max-w-sm w-full relative shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
      <button onClick={onClose} className="absolute -top-4 -right-4 bg-red-500 text-white border-4 border-black p-2 rounded-xl hover:scale-110 transition-transform shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-50"><X className="w-6 h-6 stroke-[3px]" /></button>
      
      <div className="text-center mb-6">
        <h3 className="text-3xl font-black text-black uppercase tracking-tighter flex items-center justify-center gap-2"><Grid className="w-8 h-8 text-black fill-cyan-400" /> Pattern Lock</h3>
        <div className="flex justify-center gap-4 mt-2 text-xs font-bold text-black">
           <span className="bg-pink-100 px-2 py-1 border border-black rounded">LEVEL: {gameState === 'START' ? 0 : sequence.length}</span>
           <span className="bg-green-100 px-2 py-1 border border-black rounded flex items-center gap-1"><Trophy className="w-3 h-3" /> BEST: {highScore}</span>
        </div>
      </div>

      <div className="aspect-square bg-slate-900 rounded-xl p-4 border-4 border-black mb-6 shadow-inner relative overflow-hidden">
        {gameState === 'GAMEOVER' && (
          <div className="absolute inset-0 z-20 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center text-white animate-in fade-in duration-200">
            <div className="text-red-500 font-black text-4xl mb-2 drop-shadow-[2px_2px_0px_white]">DENIED!</div>
            <div className="text-center space-y-1 mb-6">
              <div className="text-slate-300 text-sm font-mono">LEVEL REACHED</div>
              <div className="text-3xl font-black text-pink-400">{sequence.length - 1}</div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 h-full">
          {COLORS.map((color, i) => (
            <button 
              key={i}
              onClick={() => handlePadClick(i)}
              className={`rounded-2xl border-4 border-black transition-all duration-100
                ${activeLight === i ? `${color} brightness-150 shadow-[0_0_30px_rgba(255,255,255,0.8)] scale-95` : `${color} opacity-60 hover:opacity-80`}
                ${gameState !== 'INPUT' ? 'cursor-default' : 'cursor-pointer active:scale-90'}
              `}
            />
          ))}
        </div>
      </div>

      <div className="text-center h-16 flex flex-col justify-center">
        {gameState === 'START' && <button onClick={startGame} className="bg-purple-500 text-white w-full py-3 rounded-xl font-black text-xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none transition-all flex items-center justify-center gap-2"><Play className="w-6 h-6 fill-white" /> DECRYPT</button>}
        {(gameState === 'SHOWING' || gameState === 'INPUT') && <div className="text-sm font-bold text-black animate-pulse">{gameState === 'SHOWING' ? 'OBSERVE PATTERN...' : 'REPEAT SEQUENCE'}</div>}
        {gameState === 'GAMEOVER' && <button onClick={startGame} className="bg-yellow-400 text-black w-full py-3 rounded-xl font-black text-xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none transition-all flex items-center justify-center gap-2"><RotateCcw className="w-6 h-6" /> RETRY</button>}
      </div>
    </div>
  );
};

// --- RANDOM GAME SELECTOR ---
export const MiniGame = ({ onClose }) => {
  // Randomly pick a game type on mount
  const [gameType] = useState(() => Math.random() > 0.5 ? 'NEURAL' : 'PATTERN');
  
  return gameType === 'NEURAL' 
    ? <NeuralLinkGame onClose={onClose} /> 
    : <PatternDecryptorGame onClose={onClose} />;
};