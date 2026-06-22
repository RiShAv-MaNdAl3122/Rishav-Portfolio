import React from 'react';

export default function Education() {
  return (
    <section id="education" className="py-16 text-left max-w-[900px] mx-auto px-6 md:px-16 scroll-reveal reveal-on-scroll">
      <div className="text-center mb-12">
        <h2 className="font-headline-md text-2xl sm:text-3xl font-bold text-white flex items-center justify-center gap-3">
          Academic <span className="text-[#2e66ff]">Trajectory</span>
        </h2>
        <div className="h-1 w-20 bg-[#2e66ff] mx-auto mt-4 rounded-full"></div>
      </div>

      <div className="relative border-l border-[#434655]/50 ml-4 md:ml-8 pl-8 sm:pl-12 space-y-12">
        {/* Timeline Item 1 */}
        <div className="relative">
          {/* Active node dot */}
          <div className="absolute -left-[41px] sm:-left-[57px] top-1 w-4 h-4 rounded-full bg-[#2e66ff] ring-4 ring-[#0b1326]"></div>
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1.5">
            <span className="font-label-md text-xs sm:text-sm text-[#b6c4ff] font-bold">
              B. Tech in Computer Science and Engineering
            </span>
            <span className="font-label-md text-xs sm:text-sm text-[#8d90a1] font-bold">
              08/2024 — 05/2028
            </span>
          </div>
          
          <h3 className="font-headline-sm text-lg sm:text-xl font-bold text-white">
            VIT Bhopal University
          </h3>
          <p className="text-[#c3c5d8] font-body-md text-sm sm:text-base">
            Bhopal, India
          </p>
          
          <div className="mt-4 p-4 sm:p-5 glass-card rounded-lg border border-[#434655]/50 max-w-xl">
            <ul className="space-y-2 text-xs sm:text-sm text-[#c3c5d8] list-disc list-outside pl-5 leading-relaxed">
              <li>Prepared and delivered technical presentations on advanced engineering topics.</li>
              <li>Collaborated on group software projects, contributing directly to codebase management.</li>
            </ul>
          </div>
        </div>

        {/* Timeline Item 2 */}
        <div className="relative">
          {/* Secondary node dot */}
          <div className="absolute -left-[41px] sm:-left-[57px] top-1 w-4 h-4 rounded-full bg-[#434655] ring-4 ring-[#0b1326]"></div>
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1.5">
            <span className="font-label-md text-xs sm:text-sm text-[#b6c4ff] font-bold">
              ISC (Class XII) &amp; ICSE (Class X)
            </span>
            <span className="font-label-md text-xs sm:text-sm text-[#8d90a1] font-bold">
              Graduated 2024
            </span>
          </div>
          
          <h3 className="font-headline-sm text-lg sm:text-xl font-bold text-white">
            St. Joan's School
          </h3>
          <p className="text-[#c3c5d8] font-body-md text-sm sm:text-base">
            Kolkata, India
          </p>
          
          <div className="mt-4 p-4 sm:p-5 glass-card rounded-lg border border-[#434655]/50 max-w-xl">
            <ul className="space-y-2 text-xs sm:text-sm text-[#c3c5d8] list-disc list-outside pl-5 leading-relaxed">
              <li>Participated in school exhibitions, science events, and technical group projects.</li>
              <li>Created content for digital platforms while managing rigorous academic timelines.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
