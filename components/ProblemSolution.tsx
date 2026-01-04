import React from 'react';

export const ProblemSolution: React.FC = () => {
  return (
    <>
      <section className="py-32 bg-stone-100/50">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-display text-stone-900 mb-8 leading-tight">
                The era of loud <br />
                content is <span className="italic text-stone-500">over.</span>
              </h2>
            </div>
            <div>
              <p className="text-lg text-stone-600 leading-relaxed font-light mb-6">
                Algorithms have evolved. They no longer reward shock value alone. They reward connection, clarity, and genuine curiosity.
              </p>
              <p className="text-lg text-stone-600 leading-relaxed font-light">
                Yet most creators still design in the dark, relying on outdated best practices or subjective feedback from peers who aren't their audience.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-white border-y border-stone-100">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="flex flex-col md:flex-row justify-between items-start mb-20 gap-8">
             <div className="max-w-md">
                <span className="text-xs font-semibold tracking-widest text-stone-400 uppercase">Our Approach</span>
                <h2 className="text-3xl font-display text-stone-900 mt-4 leading-tight">
                  Design decisions backed by probabilistic models.
                </h2>
             </div>
             <p className="max-w-md text-stone-500 leading-relaxed">
               We simulate the viewer's subconscious processing. Before a human consciously decides to click, their brain has already made a judgment. We measure that split-second reaction.
             </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 border-t border-stone-100 pt-12">
            <div>
              <h3 className="text-lg font-medium text-stone-900 mb-4">Semantic Clarity</h3>
              <p className="text-stone-500 leading-relaxed text-sm">
                Can the viewer identify the subject and the premise within 200ms? We map visual hierarchy to ensure the message lands instantly.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium text-stone-900 mb-4">Emotional Weight</h3>
              <p className="text-stone-500 leading-relaxed text-sm">
                We analyze facial expressions and scene composition to determine the emotional valence. Is it confusing, scary, exciting, or boring?
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium text-stone-900 mb-4">The Curiosity Gap</h3>
              <p className="text-stone-500 leading-relaxed text-sm">
                The most important metric. Does the image create an intellectual itch that only a click can scratch? We quantify this specific tension.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};