import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#060e20] border-t border-[#434655]/50 w-full py-12">
      <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-16 max-w-[1200px] mx-auto gap-6 text-center md:text-left">
        <div className="font-headline-sm text-lg md:text-xl font-bold text-[#dae2fd]">
          Rishav Mandal
        </div>
        <div className="text-[#c3c5d8]/80 font-body-md text-sm">
          © {new Date().getFullYear()} Rishav Mandal. Built with precision.
        </div>
        <div className="flex flex-wrap gap-6 items-center justify-center md:justify-end">
          <a
            href="https://www.linkedin.com/in/rishav-mandal-655318339"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#c3c5d8] hover:text-[#b6c4ff] transition-colors font-label-md text-sm hover:underline"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/RiShAv-MaNdAl3122"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#c3c5d8] hover:text-[#b6c4ff] transition-colors font-label-md text-sm hover:underline"
          >
            GitHub
          </a>
          <a
            href="mailto:rishavmandal376217@gmail.com"
            className="text-[#c3c5d8] hover:text-[#b6c4ff] transition-colors font-label-md text-sm hover:underline"
          >
            Contact
          </a>
          <a
            href="/Rishav_Mandal_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded border border-[#2e66ff]/60 text-[#2e66ff] hover:bg-[#2e66ff]/10 hover:border-[#2e66ff] font-label-md text-sm font-semibold transition-all active:scale-95"
          >
            <span className="material-symbols-outlined text-base">open_in_new</span>
            View CV
          </a>
        </div>
      </div>
    </footer>
  );
}
