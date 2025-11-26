import React, { useState, useRef, useEffect } from 'react';
import { Loader2, FileText, ArrowLeft } from 'lucide-react';
import { MAKING_OF_LOGS } from '../../data/making_of';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export default function AdminTerminal({ onClose }) {
  const [history, setHistory] = useState([
    { type: 'info', text: 'TinkerHub_OS [Version 2.4.6]' },
    { type: 'info', text: 'Type "help" for command list.' },
    { type: 'br' }
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [view, setView] = useState('CONSOLE'); 
  
  const scrollRef = useRef(null);

  useEffect(() => { if (scrollRef.current && view === 'CONSOLE') scrollRef.current.scrollTop = scrollRef.current.scrollHeight; }, [history, view]);

  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape' && view === 'EDITOR') setView('CONSOLE'); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [view]);

  const addToLog = (text, type = 'text') => setHistory(prev => [...prev, { type, text }]);

  const handleCommand = async (e) => {
    if (e.key !== 'Enter' || isProcessing || !input.trim()) return;
    
    const cmd = input.trim().toLowerCase();
    setInput('');
    setIsProcessing(true);
    addToLog(`user@tinkerhub:~$ ${cmd}`, 'cmd');

    // --- COMMAND: HELP (Standard) ---
    if (cmd === 'help') {
      addToLog('COMMAND LIST:', 'header');
      addToLog('  how_its_made    : View AI Development Logs');
      addToLog('  coffee          : Brew a virtual cup');
      addToLog('  joke            : Tell a dev joke');
      addToLog('  hack_nasa       : Initiate protocol 42');
      addToLog('  whoami          : Identity check');
      addToLog('  clear           : Clear Terminal');
    } 
    
    // --- COMMAND: HELP --FORCE (Admin Reveal) ---
    else if (cmd === 'help --force') {
      addToLog('ADMIN COMMAND LIST:', 'header');
      addToLog('  how_its_made    : View AI Development Logs');
      addToLog('  sudo reveal_data: [ADMIN] View Database');
      addToLog('  clear           : Clear Terminal');
    }

    else if (cmd === 'clear') {
      setHistory([]);
    }

    // --- FUN COMMANDS ---
    else if (cmd === 'coffee') {
      await delay(200);
      addToLog("    (  (", 'warn');
      addToLog("     )  )", 'warn');
      addToLog("   ........", 'warn');
      addToLog("   |      |]", 'warn');
      addToLog("   \\      /", 'warn');
      addToLog("    `----'", 'warn');
      addToLog("Caffeine level increased.", 'success');
    }

    else if (cmd === 'whoami') {
      addToLog("You are the creator. (Or at least the one typing.)", 'text');
    }

    else if (cmd === 'joke') {
      const jokes = [
        "Why do programmers prefer dark mode? Because light attracts bugs.",
        "How many programmers does it take to change a light bulb? None, that's a hardware problem.",
        "I would tell you a UDP joke, but you might not get it.",
        "A SQL query walks into a bar, walks up to two tables and asks, 'Can I join you?'"
      ];
      const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
      addToLog(randomJoke, 'success');
    }

    else if (cmd === 'hack_nasa') {
      addToLog("Initiating brute force...", 'error');
      await delay(800);
      addToLog("Bypassing firewall...", 'error');
      await delay(800);
      addToLog("Accessing mainframe...", 'error');
      await delay(1200);
      addToLog("ACCESS DENIED. Nice try, script kiddie.", 'warn');
    }

    // --- UTILITY COMMANDS ---
    else if (cmd === 'how_its_made') {
      addToLog('LOCATING FILE...', 'warn');
      await delay(600);
      addToLog('OPENING STREAM: project_genesis.log', 'success');
      await delay(800);
      setView('EDITOR'); 
    }

    else if (cmd === 'sudo reveal_data') {
        addToLog('Requesting Admin Privileges...', 'warn');
        await delay(1000);
        const data = JSON.parse(localStorage.getItem('tinkerhub_submissions') || '[]');
        if (data.length > 0) {
          addToLog(`ACCESS GRANTED. Found ${data.length} records:`, 'success');
          data.forEach(d => addToLog(`> [${d.date}] ${d.name}: ${d.link}`));
        } else {
          addToLog('ACCESS GRANTED. Database is empty.', 'text');
        }
    } 
    
    else {
      addToLog(`Command not found: ${cmd}`, 'error');
    }

    setIsProcessing(false);
  };

  return (
    <div className="bg-black border border-green-500/30 rounded-lg p-0 font-mono text-sm text-green-500 w-full max-w-3xl h-[60vh] flex flex-col relative shadow-[0_0_50px_rgba(0,255,0,0.1)] overflow-hidden">
      <button onClick={onClose} className="absolute top-2 right-2 z-50 hover:text-white bg-black/50 px-2 rounded">[X]</button>
      {view === 'CONSOLE' && (
        <>
          <div className="p-2 border-b border-green-900 flex justify-between items-center bg-green-900/10"><span>> ADMIN_CONSOLE.exe</span>{isProcessing && <Loader2 className="animate-spin w-4 h-4"/>}</div>
          <div ref={scrollRef} className="flex-grow overflow-y-auto p-4 space-y-1 custom-scrollbar">
            {history.map((line, i) => (<div key={i} className={`${line.type === 'cmd' ? 'text-white mt-4' : line.type === 'header' ? 'text-yellow-400 font-bold mt-2' : line.type === 'error' ? 'text-red-500' : line.type === 'success' ? 'text-cyan-400' : line.type === 'warn' ? 'text-orange-500' : 'text-green-600'} whitespace-pre-wrap`}>{line.text}</div>))}
          </div>
          <div className="border-t border-green-900 p-2 flex gap-2 items-center bg-green-900/10"><span className="font-bold animate-pulse">{'>'}</span><input autoFocus type="text" value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleCommand} disabled={isProcessing} className="bg-transparent outline-none flex-grow text-white placeholder-green-900" placeholder="Awaiting Input..." /></div>
        </>
      )}
      {view === 'EDITOR' && (
        <div className="flex flex-col h-full bg-slate-900 text-slate-300">
          <div className="bg-slate-800 text-slate-400 p-2 text-xs flex justify-between items-center border-b border-slate-700"><div className="flex items-center gap-2"><FileText className="w-4 h-4" /><span className="font-bold">project_genesis.log</span><span className="text-slate-600 ml-2">-- READ ONLY --</span></div><button onClick={() => setView('CONSOLE')} className="flex items-center gap-1 hover:text-white bg-slate-700 px-2 py-1 rounded"><ArrowLeft className="w-3 h-3" /> EXIT VIEWER</button></div>
          <div className="flex-grow overflow-y-auto p-6 font-mono text-xs md:text-sm leading-relaxed bg-[#1e1e1e] text-[#d4d4d4]">
            {MAKING_OF_LOGS.map((line, i) => (<div key={i} className="flex"><span className="text-slate-600 mr-4 select-none w-6 text-right">{i + 1}</span><span className={line.startsWith('>') ? 'text-green-400' : line.startsWith('=') ? 'text-blue-400' : line.includes('ERROR') ? 'text-red-400' : 'text-gray-300'}>{line}</span></div>))}
            <div className="animate-pulse text-green-500 mt-2">_</div>
          </div>
          <div className="bg-blue-600 text-white p-1 text-xs flex justify-between px-4"><span>MODE: VIEW</span><span>LINES: {MAKING_OF_LOGS.length}</span><span>UTF-8</span></div>
        </div>
      )}
    </div>
  );
}