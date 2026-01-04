import React from 'react';
import { Hero } from './components/Hero';
import { Analyzer } from './components/Analyzer';
import { ProblemSolution } from './components/ProblemSolution';
import { HowItWorks } from './components/HowItWorks';
import { Footer } from './components/Footer';

function App() {
  return (
    <main className="bg-stone-50 min-h-screen text-stone-900 selection:bg-stone-200 selection:text-stone-900">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-stone-50/80 backdrop-blur-md border-b border-stone-200 h-20 flex items-center transition-all duration-300">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="font-display font-bold text-xl tracking-tight text-stone-900">
            Prime Studios
          </div>
          <div className="flex items-center gap-8 text-sm font-medium text-stone-500">
            <button onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-stone-900 transition-colors hidden sm:block">
              Methodology
            </button>
            <button onClick={() => document.getElementById('analyzer')?.scrollIntoView({ behavior: 'smooth' })} className="px-5 py-2 bg-stone-900 text-white hover:bg-stone-800 rounded-sm transition-colors shadow-sm">
              Open Studio
            </button>
          </div>
        </div>
      </nav>

      <Hero />
      
      <div className="relative z-20 mb-32">
        <Analyzer />
      </div>

      <ProblemSolution />
      <HowItWorks />
      
      <Footer />
    </main>
  );
}

export default App;