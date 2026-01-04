import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-stone-200 py-16">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        
        <div className="text-center md:text-left">
           <span className="font-display font-bold text-xl text-stone-900 tracking-tight">Prime Studios</span>
           <p className="text-xs text-stone-400 mt-2">Tools for the modern broadcaster.</p>
        </div>

        <div className="flex gap-8 text-sm text-stone-500 font-medium">
          <a href="#" className="hover:text-stone-900 transition-colors">Methodology</a>
          <a href="#" className="hover:text-stone-900 transition-colors">Terms of Use</a>
          <a href="#" className="hover:text-stone-900 transition-colors">Privacy</a>
        </div>

        <div className="text-xs text-stone-400">
          © {new Date().getFullYear()} Prime Studios Inc.
        </div>
      </div>
    </footer>
  );
};