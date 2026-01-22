
import React, { useState } from 'react';
import { AnalysisResult, VideoScene } from '../types';

interface ResultDisplayProps {
  result: AnalysisResult;
}

const SceneCard: React.FC<{ scene: VideoScene, index: number }> = ({ scene, index }) => {
  const [activeModel, setActiveModel] = useState<'sora' | 'veo' | 'standard'>('sora');
  const [showTranslation, setShowTranslation] = useState(true);

  const getPrompt = () => {
    if (activeModel === 'sora') return scene.soraPrompt;
    if (activeModel === 'veo') return scene.veoPrompt;
    return scene.standardPrompt;
  };

  const copy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    alert(`${label} copied!`);
  };

  const copyForChatGPT = () => {
    const modelName = activeModel === 'sora' ? 'OpenAI Sora' : activeModel === 'veo' ? 'Google Veo 3' : 'AI Video Generator';
    const chatGPTPrompt = `Act as an expert AI Video Prompt Engineer. I have a base prompt for ${modelName} extracted from a video:

"${getPrompt()}"

Please refine this prompt to be more cinematic, descriptive, and technically optimized for ${modelName}. Add more specific camera details, lighting nuances, and texture descriptions while maintaining the original intent.`;
    
    navigator.clipboard.writeText(chatGPTPrompt).then(() => {
      // Direct user to ChatGPT in a new tab
      window.open('https://chatgpt.com', '_blank');
    }).catch(err => {
      console.error('Failed to copy: ', err);
    });
  };

  return (
    <div className="relative pl-8 pb-10 border-l border-white/10 last:pb-0">
      <div className="absolute left-[-5px] top-0 w-[9px] h-[9px] bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
      
      <div className="glass-card p-6 rounded-2xl border-white/5 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <span className="text-blue-400 font-mono text-xs font-bold px-2 py-1 bg-blue-500/10 rounded border border-blue-500/20">
            SCENE {index + 1} • {scene.timestamp}
          </span>
          <div className="flex p-0.5 bg-slate-950 rounded-lg border border-white/5">
            {(['sora', 'veo', 'standard'] as const).map(m => (
              <button
                key={m}
                onClick={() => setActiveModel(m)}
                className={`px-3 py-1 rounded-md text-[10px] font-bold transition-all ${activeModel === m ? 'bg-slate-800 text-white' : 'text-slate-500 hover:text-slate-300'}`}
              >
                {m.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
             <h4 className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Deskripsi & Analisa</h4>
             <button 
                onClick={() => setShowTranslation(!showTranslation)}
                className="text-[10px] flex items-center gap-1 text-blue-400 hover:text-blue-300 transition-colors"
             >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" /></svg>
                {showTranslation ? 'Tampilkan Inggris' : 'Tampilkan Indo'}
             </button>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed italic">
            {showTranslation ? `"${scene.translation}"` : `"${scene.description}"`}
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Prompts</h4>
            <div className="flex gap-2">
               <button 
                onClick={copyForChatGPT}
                className="flex items-center gap-1.5 px-3 py-1 bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 border border-teal-500/20 rounded-lg text-[10px] font-bold transition-all"
                title="Copy and open ChatGPT"
              >
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5153-4.9108 6.0462 6.0462 0 0 0-4.7471-3.124 5.9847 5.9847 0 0 0-4.6923 1.0623 5.9847 5.9847 0 0 0-4.9108-.5153 6.0462 6.0462 0 0 0-3.124 4.7471 5.9847 5.9847 0 0 0 1.0623 4.6923 5.9847 5.9847 0 0 0-.5153 4.9108 6.0462 6.0462 0 0 0 4.7471 3.124 5.9847 5.9847 0 0 0 4.6923-1.0623 5.9847 5.9847 0 0 0 4.9108.5153 6.0462 6.0462 0 0 0 3.124-4.7471 5.9847 5.9847 0 0 0-1.0623-4.6923zM18.2551 15.3155a3.6141 3.6141 0 0 1-2.5512 1.0543l-2.0315-.0004-3.5654 2.0573v-1.9543l-1.1274-.6511a3.6141 3.6141 0 0 1-1.807-3.1299l-.0004-2.4334 1.1274-.6511a3.6141 3.6141 0 0 1 3.614-.0001l2.0315 1.1731 3.5654-2.0573v1.9543l1.1274.6511a3.6141 3.6141 0 0 1 1.807 3.1299l.0004 2.4334-1.1274.6511a3.6141 3.6141 0 0 1-1.0543.8542z"/></svg>
                REFINE IN CHATGPT
                <svg className="w-2.5 h-2.5 ml-0.5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
              </button>
            </div>
          </div>
          
          <div className="relative group">
            <div className="bg-slate-950 p-4 rounded-xl border border-white/5 text-slate-100 text-sm font-medium pr-10 min-h-[60px]">
              {getPrompt()}
              <button 
                onClick={() => copy(getPrompt(), "Prompt")}
                className="absolute top-3 right-3 p-1.5 hover:bg-white/5 rounded-md transition-colors text-slate-500"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  return (
    <div className="w-full max-w-4xl space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center space-y-3">
        <h2 className="text-2xl font-bold">Analysis Overview</h2>
        <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">{result.overallSummary}</p>
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          {result.keywords.map((kw, i) => (
            <span key={i} className="px-3 py-1 bg-slate-900 border border-white/5 rounded-full text-[10px] text-slate-400 uppercase tracking-tighter">
              {kw}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-slate-500 font-bold text-[10px] uppercase tracking-[0.2em] mb-6 text-center">Scene-by-Scene Breakdown</h3>
        <div className="max-w-3xl mx-auto">
          {result.scenes.map((scene, idx) => (
            <SceneCard key={idx} scene={scene} index={idx} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;
