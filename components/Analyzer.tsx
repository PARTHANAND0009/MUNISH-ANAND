import React, { useState, useRef } from 'react';
import { analyzeThumbnail } from '../services/geminiService';
import { AnalysisResult, AnalysisStatus } from '../types';
import { Upload, X, RefreshCw, PenTool, AlertCircle, CheckCircle2, MinusCircle } from 'lucide-react';
import { Button } from './Button';

export const Analyzer: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
        setStatus(AnalysisStatus.IDLE);
        setResult(null);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleAnalyze = async () => {
    if (!preview) return;

    setStatus(AnalysisStatus.ANALYZING);
    try {
      const base64Data = preview.split(',')[1];
      const data = await analyzeThumbnail(base64Data);
      setResult(data);
      setStatus(AnalysisStatus.COMPLETE);
    } catch (error) {
      console.error(error);
      setStatus(AnalysisStatus.ERROR);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Strong': return <CheckCircle2 className="w-4 h-4 text-emerald-600" />;
      case 'Weak': return <AlertCircle className="w-4 h-4 text-rose-600" />;
      default: return <MinusCircle className="w-4 h-4 text-stone-400" />;
    }
  };

  return (
    <div id="analyzer" className="w-full max-w-7xl mx-auto px-6">
      <div className="bg-white rounded-sm border border-stone-200 shadow-sm min-h-[700px] flex flex-col lg:flex-row overflow-hidden">
        
        {/* Left Panel: Input / Canvas */}
        <div className="lg:w-5/12 p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-stone-200 bg-stone-50/50 flex flex-col">
          <div className="mb-8 flex justify-between items-center">
            <span className="text-xs font-semibold tracking-widest text-stone-400 uppercase">Asset Review</span>
            {status === AnalysisStatus.ANALYZING && (
              <span className="text-xs font-mono text-stone-500 flex items-center gap-2">
                <RefreshCw className="w-3 h-3 animate-spin" /> REVIEWING
              </span>
            )}
          </div>

          <div className="flex-1 flex flex-col justify-center items-center">
            {!preview ? (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="w-full aspect-video border border-stone-200 bg-white hover:border-stone-400 transition-all duration-500 cursor-pointer flex flex-col items-center justify-center gap-6 group shadow-sm"
              >
                <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center group-hover:bg-stone-200 transition-colors">
                  <Upload className="w-5 h-5 text-stone-500" />
                </div>
                <div className="text-center">
                  <p className="text-stone-900 font-medium font-display text-lg">Upload Asset</p>
                  <p className="text-stone-400 text-sm mt-2">1280x720 • JPG/PNG</p>
                </div>
              </div>
            ) : (
              <div className="relative w-full shadow-md group">
                <img 
                  src={preview} 
                  alt="Preview" 
                  className="w-full h-auto block" 
                />
                <button 
                  onClick={() => { setFile(null); setPreview(null); setResult(null); }}
                  className="absolute top-2 right-2 p-2 bg-black/70 rounded-sm text-white hover:bg-black transition-colors opacity-0 group-hover:opacity-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
          </div>

          <div className="mt-8">
            <Button 
              fullWidth 
              onClick={handleAnalyze} 
              disabled={!file || status === AnalysisStatus.ANALYZING}
              variant={!file ? 'secondary' : 'primary'}
            >
              {status === AnalysisStatus.ANALYZING ? "Processing Request..." : "Request Studio Review"}
            </Button>
          </div>
        </div>

        {/* Right Panel: Studio Report */}
        <div className="lg:w-7/12 bg-white flex flex-col relative">
          {status === AnalysisStatus.COMPLETE && result ? (
            <div className="flex-1 animate-fade-in overflow-y-auto max-h-[90vh] lg:max-h-none">
              
              {/* Header */}
              <div className="p-8 lg:p-12 border-b border-stone-100">
                <div className="flex items-start justify-between gap-8">
                  <div>
                    <span className="text-xs font-semibold tracking-widest text-stone-400 uppercase block mb-3">Studio Verdict</span>
                    <h3 className="text-2xl md:text-3xl font-display text-stone-900 leading-tight">
                      "{result.studio_verdict}"
                    </h3>
                  </div>
                  <div className="flex-shrink-0 text-center pl-6 border-l border-stone-100">
                    <div className="text-4xl font-display font-medium text-stone-900">{result.attention_score}</div>
                    <div className="text-[10px] font-semibold text-stone-400 uppercase tracking-widest mt-1">Quality<br/>Score</div>
                  </div>
                </div>
              </div>

              <div className="p-8 lg:p-12 space-y-12">
                
                {/* First Impression */}
                <div>
                  <h4 className="font-display text-lg text-stone-900 mb-4 flex items-center gap-2">
                    First Impression <span className="text-xs font-sans font-normal text-stone-400 bg-stone-100 px-2 py-0.5 rounded-full">300ms</span>
                  </h4>
                  <p className="text-stone-600 leading-relaxed font-light text-lg">
                    {result.first_impression}
                  </p>
                </div>

                {/* Performance Factors */}
                <div>
                  <h4 className="font-display text-lg text-stone-900 mb-6">Performance Factors</h4>
                  <div className="grid grid-cols-1 gap-4">
                    {result.performance_factors.map((factor, idx) => (
                      <div key={idx} className="flex items-start gap-4 p-4 border border-stone-100 bg-stone-50/30 rounded-sm">
                        <div className="mt-0.5">
                          {getStatusIcon(factor.status)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-medium text-stone-900">{factor.element}</span>
                            <span className={`text-[10px] uppercase tracking-wide font-semibold px-1.5 py-0.5 rounded-sm ${
                              factor.status === 'Strong' ? 'bg-emerald-100 text-emerald-700' :
                              factor.status === 'Weak' ? 'bg-rose-100 text-rose-700' :
                              'bg-stone-200 text-stone-600'
                            }`}>
                              {factor.status}
                            </span>
                          </div>
                          <p className="text-sm text-stone-500 leading-relaxed">
                            {factor.reasoning}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Studio Note */}
                <div className="bg-stone-900 text-stone-50 p-6 md:p-8 rounded-sm shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <PenTool className="w-24 h-24" />
                  </div>
                  <div className="relative z-10">
                    <span className="text-xs font-semibold tracking-widest text-stone-400 uppercase block mb-3">Studio Note</span>
                    <p className="text-lg md:text-xl font-display leading-relaxed">
                      {result.studio_note}
                    </p>
                  </div>
                </div>

              </div>

            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-12">
              <div className="w-16 h-16 border border-stone-200 bg-stone-50 rounded-full flex items-center justify-center mb-6">
                <PenTool className="w-6 h-6 text-stone-300" />
              </div>
              <h3 className="text-lg font-display text-stone-900 mb-2">Workspace Ready</h3>
              <p className="text-sm text-stone-500 max-w-xs leading-relaxed">
                Upload a client asset to begin the design audit.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};