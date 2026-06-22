import React from 'react';

export default function CTA() {
  return (
    <section id="contact" className="py-16 text-center scroll-reveal reveal-on-scroll w-full">
      <div className="max-w-[1200px] mx-auto px-6 md:px-16 w-full">
        <div className="glass-card rounded-3xl p-8 sm:p-16 text-center space-y-8 relative overflow-hidden shadow-2xl">
          {/* Soft Background Glow */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[350px] h-[350px] bg-gradient-to-tr from-[#2e66ff]/10 to-transparent rounded-full filter blur-[60px] pointer-events-none"></div>

          <h2 className="font-display-lg text-2xl sm:text-3xl lg:text-4xl font-bold text-white relative z-10">
            Let's build the future of AI together.
          </h2>
          
          <p className="text-[#c3c5d8] max-w-2xl mx-auto font-body-lg text-sm sm:text-base leading-relaxed relative z-10">
            I'm currently seeking internship and entry-level opportunities where I can apply my deep learning and computational intelligence skills to impactful projects.
          </p>
          
          <div className="flex justify-center relative z-10 pt-4">
            <a 
              href="mailto:rishavmandal376217@gmail.com"
              className="inline-flex items-center gap-2 bg-[#2e66ff] text-white hover:bg-[#2e66ff]/90 px-8 py-4 rounded-full font-label-md text-sm font-bold scale-100 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-[#2e66ff]/25"
            >
              Get in Touch
              <span className="material-symbols-outlined text-sm">send</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
