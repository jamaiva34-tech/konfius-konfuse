
import React, { useState } from 'react';
import VideoUploader from './components/VideoUploader';
import ResultDisplay from './components/ResultDisplay';
import { analyzeVideoFile, analyzeVideoUrl } from './services/geminiService';
import { AnalysisResult, AnalysisStatus, VideoDuration } from './types';

const App: React.FC = () => {
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'upload' | 'url'>('upload');
  const [urlInput, setUrlInput] = useState('');
  const [duration, setDuration] = useState<VideoDuration>('10s');

  const handleVideoSelected = async (base64: string, mimeType: string) => {
    setStatus(AnalysisStatus.LOADING);
    setError(null);
    try {
      const analysis = await analyzeVideoFile(base64, mimeType, duration);
      setResult(analysis);
      setStatus(AnalysisStatus.SUCCESS);
    } catch (err: any) {
      setError(err.message || "Failed to analyze video file.");
      setStatus(AnalysisStatus.ERROR);
    }
  };

  const handleUrlSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;
    
    setStatus(AnalysisStatus.LOADING);
    setError(null);
    try {
      const analysis = await analyzeVideoUrl(urlInput, duration);
      setResult(analysis);
      setStatus(AnalysisStatus.SUCCESS);
    } catch (err: any) {
      setError("Failed to analyze URL. Ensure the link is public and accessible.");
      setStatus(AnalysisStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-blue-500/30 font-sans">
      <nav className="sticky top-0 z-50 glass-card px-6 py-4 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center font-black shadow-lg shadow-blue-500/20">V2P</div>
          <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">Video2Prompt</span>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12 flex flex-col items-center">
        <header className="text-center mb-8 space-y-4">
          <h1 className="text-5xl font-black tracking-tight leading-tight">
            Analyze <span className="text-blue-500">Short-form</span> Video
          </h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Reverse engineer videos for Sora and Google Veo.
          </p>
        </header>

        {/* Global Config Section */}
        <div className="w-full max-w-2xl mb-10 flex flex-col items-center gap-4">
           <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Target Generation Duration</span>
            <div className="flex p-1 bg-slate-900 rounded-xl border border-white/5">
              {(['5s', '8s', '10s', '15s'] as VideoDuration[]).map(d => (
                <button
                  key={d}
                  onClick={() => setDuration(d)}
                  className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${duration === d ? 'bg-slate-700 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex p-1 bg-slate-900/50 rounded-xl border border-white/10 mb-8 w-full max-w-md">
          <button 
            onClick={() => setActiveTab('upload')}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'upload' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
          >
            Upload File
          </button>
          <button 
            onClick={() => setActiveTab('url')}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'url' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
          >
            Social Link
          </button>
        </div>

        <div className="w-full flex flex-col items-center space-y-10">
          {activeTab === 'upload' ? (
            <VideoUploader 
              onVideoSelected={handleVideoSelected} 
              isLoading={status === AnalysisStatus.LOADING} 
            />
          ) : (
            <form onSubmit={handleUrlSubmit} className="w-full max-w-2xl space-y-4">
              <div className="relative group">
                <input 
                  type="url"
                  placeholder="Paste YouTube Short or FB Reel link here..."
                  className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-5 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-slate-600"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  required
                />
                <button 
                  type="submit"
                  disabled={status === AnalysisStatus.LOADING}
                  className="absolute right-3 top-3 bottom-3 px-6 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 rounded-xl font-bold transition-all"
                >
                  {status === AnalysisStatus.LOADING ? 'Analyzing...' : 'Analyze'}
                </button>
              </div>
            </form>
          )}

          {status === AnalysisStatus.LOADING && (
            <div className="flex flex-col items-center gap-6 py-10">
              <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
              <p className="text-xl font-bold text-white animate-pulse">Processing Multi-Model Prompts...</p>
            </div>
          )}

          {status === AnalysisStatus.ERROR && (
            <div className="w-full max-w-2xl p-6 bg-red-500/10 border border-red-500/20 rounded-2xl text-center">
              <p className="text-red-400 font-bold mb-4">{error}</p>
              <button onClick={() => setStatus(AnalysisStatus.IDLE)} className="px-6 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-xl text-red-200 font-bold">Retry</button>
            </div>
          )}

          {status === AnalysisStatus.SUCCESS && result && (
            <ResultDisplay result={result} />
          )}
        </div>
      </main>

      <footer className="mt-20 py-10 border-t border-white/5 text-center">
        <p className="text-slate-600 text-sm">Targeting Sora & Veo 3 Engine Optimized Outputs</p>
      </footer>
    </div>
  );
};

export default App;
