import React from 'react';

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-32 bg-stone-50">
      <div className="container mx-auto px-6 max-w-5xl">
        
        <div className="grid md:grid-cols-12 gap-16">
          {/* Left: Intro */}
          <div className="md:col-span-4">
            <h2 className="text-3xl font-display text-stone-900 mb-6">Evaluation<br />Criteria</h2>
            <p className="text-stone-500 text-sm leading-relaxed mb-8">
              A thumbnail is not art; it is a promise. We grade how well that promise is communicated through four distinct lenses.
            </p>
            <div className="w-12 h-px bg-stone-300"></div>
          </div>

          {/* Right: Specs Sheet */}
          <div className="md:col-span-8">
            <div className="space-y-px bg-stone-200 border border-stone-200">
              {[
                { label: "01. Legibility", desc: "Text contrast, font weight, and subject separation on mobile viewports.", weight: "High Priority" },
                { label: "02. Facial Sentiment", desc: "Authenticity of expression and eye contact intensity.", weight: "Medium Priority" },
                { label: "03. Information Density", desc: "Cognitive load analysis. Is the image too busy or too sparse?", weight: "High Priority" },
                { label: "04. Concept Novelty", desc: "Uniqueness compared to trending assets in the same category.", weight: "Contextual" }
              ].map((item, i) => (
                <div key={i} className="bg-white p-8 transition-colors duration-300 hover:bg-stone-50">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                    <div className="max-w-md">
                      <h4 className="text-lg font-display text-stone-900 mb-2">{item.label}</h4>
                      <p className="text-sm text-stone-500 font-light leading-relaxed">{item.desc}</p>
                    </div>
                    <div className="text-right flex-shrink-0 pt-1">
                      <span className="text-xs font-semibold text-stone-400 tracking-wide uppercase">{item.weight}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};