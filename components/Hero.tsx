import React from 'react';
import { Button } from './Button';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToAnalyzer = () => {
    document.getElementById('analyzer')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProcess = () => {
    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center pt-32 pb-20">
      <div className="container mx-auto px-6 z-10 max-w-5xl relative">
        
        <div className="flex flex-col items-center text-center">
          <div className="mb-10 animate-fade-in opacity-0" style={{ animationDelay: '0.1s' }}>
            <span className="text-xs font-semibold tracking-[0.2em] text-stone-500 uppercase border-b border-stone-300 pb-1">
              Studio Tools for Creators
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-medium leading-[1.1] tracking-tight mb-8 text-stone-900 animate-slide-up opacity-0" style={{ animationDelay: '0.2s' }}>
            The science of <br />
            <span className="italic text-stone-600">human attention.</span>
          </h1>

          <p className="text-lg md:text-xl text-stone-600 mb-12 max-w-2xl mx-auto leading-relaxed font-light animate-slide-up opacity-0" style={{ animationDelay: '0.3s' }}>
            We analyze thumbnails with computer vision to predict click-through rates.
            A quiet, precision tool for professionals who value data over guesswork.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-6 animate-slide-up opacity-0" style={{ animationDelay: '0.4s' }}>
            <Button onClick={scrollToAnalyzer} className="min-w-[200px]">
              Analyze Image
            </Button>
            <Button variant="ghost" onClick={scrollToProcess} className="group">
              Read methodology <ArrowRight className="ml-2 w-4 h-4 text-stone-400 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
        
        <div className="mt-32 border-t border-stone-200 pt-12 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left animate-fade-in opacity-0" style={{ animationDelay: '0.6s' }}>
          <div>
            <div className="text-3xl font-display text-stone-900 mb-2">0.3s</div>
            <p className="text-sm text-stone-500 leading-relaxed">
              The average time a viewer spends deciding to click. Our model is trained on this micro-moment.
            </p>
          </div>
          <div>
            <div className="text-3xl font-display text-stone-900 mb-2">Vision</div>
            <p className="text-sm text-stone-500 leading-relaxed">
              Multi-modal analysis evaluates clarity, emotion, and curiosity gaps simultaneously.
            </p>
          </div>
          <div>
            <div className="text-3xl font-display text-stone-900 mb-2">Privacy</div>
            <p className="text-sm text-stone-500 leading-relaxed">
              Your assets are never used to train public models. Analysis is isolated and secure.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};