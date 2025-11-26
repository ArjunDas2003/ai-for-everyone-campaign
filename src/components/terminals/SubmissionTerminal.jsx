import React, { useState } from 'react';
import { Terminal, Send, Sparkles, X } from 'lucide-react';

export default function SubmissionTerminal({ onClose }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', link: '', tools: [] });

  const handleToolToggle = (tool) => {
    setForm(prev => {
      const tools = prev.tools.includes(tool) ? prev.tools.filter(t => t !== tool) : [...prev.tools, tool];
      return { ...prev, tools };
    });
  };

  const handleSubmit = () => {
    const existingData = JSON.parse(localStorage.getItem('tinkerhub_submissions') || '[]');
    const newEntry = { id: Date.now(), date: new Date().toLocaleDateString(), ...form };
    localStorage.setItem('tinkerhub_submissions', JSON.stringify([...existingData, newEntry]));
    setStep(2);
  };

  return (
    <div className="bg-slate-900 border-4 border-cyan-500 rounded-xl overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.2)] w-full max-w-2xl">
      <div className="bg-slate-800 p-3 flex items-center justify-between border-b-2 border-slate-700">
        <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-500" /><div className="w-3 h-3 rounded-full bg-yellow-500" /><div className="w-3 h-3 rounded-full bg-green-500" /></div>
        <div className="font-mono text-xs text-slate-400">mission_uplink.exe</div>
        <button onClick={onClose}><X className="w-5 h-5 text-slate-400 hover:text-white" /></button>
      </div>

      <div className="p-8 font-mono">
        {step === 1 ? (
          <>
            <h3 className="text-2xl font-bold text-cyan-400 mb-6 flex items-center gap-2"><Terminal className="w-6 h-6" /> INITIATE_SUBMISSION</h3>
            <div className="space-y-4">
              <div><label className="block text-slate-400 text-sm mb-1">CODENAME (Name)</label><input type="text" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="w-full bg-slate-800 border-2 border-slate-700 p-2 text-white focus:border-cyan-500 outline-none rounded" placeholder="Enter your name..." /></div>
              <div><label className="block text-slate-400 text-sm mb-1">DEPLOYMENT_URL (Project Link)</label><input type="text" value={form.link} onChange={(e) => setForm({...form, link: e.target.value})} className="w-full bg-slate-800 border-2 border-slate-700 p-2 text-white focus:border-cyan-500 outline-none rounded" placeholder="https://vercel.com/..." /></div>
              <div>
                <label className="block text-slate-400 text-sm mb-2">AI_AGENTS_USED</label>
                <div className="flex flex-wrap gap-2">
                  {['ChatGPT', 'Claude', 'Cursor', 'v0', 'Midjourney', 'Gemini'].map(tool => (
                    <label key={tool} className={`flex items-center gap-2 px-3 py-1 rounded border cursor-pointer transition-colors ${form.tools.includes(tool) ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400' : 'bg-slate-800 border-slate-700 text-slate-400'}`}>
                      <input type="checkbox" className="hidden" checked={form.tools.includes(tool)} onChange={() => handleToolToggle(tool)} />
                      <span className="text-sm">{tool}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <button onClick={handleSubmit} disabled={!form.name || !form.link} className="w-full mt-8 bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed text-black font-bold py-3 rounded hover:bg-cyan-400 flex items-center justify-center gap-2"><Send className="w-4 h-4" /> TRANSMIT DATA</button>
          </>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce"><Sparkles className="w-8 h-8 text-black" /></div>
            <h3 className="text-2xl font-bold text-white mb-2">TRANSMISSION SUCCESS</h3>
            <p className="text-slate-400">Your project has been logged in the local mainframe.</p>
            <button onClick={onClose} className="mt-6 text-cyan-400 underline decoration-dashed underline-offset-4 hover:text-white">Close Terminal</button>
          </div>
        )}
      </div>
    </div>
  );
}