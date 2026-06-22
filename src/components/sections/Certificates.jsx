import React from 'react';

export default function Certificates({ setActiveCert }) {

  const certificates = [
    {
      title: "Adobe India Hackathon",
      issuer: "Adobe India",
      image: "/certificates/AdobeIndiaHackathon.jpg",
      description: "Recognized for participating in Round 1 (MCQ) of the Adobe India Hackathon, demonstrating foundational knowledge in software development and core computer science concepts."
    },
    {
      title: "Applied Machine Learning in Python",
      issuer: "University of Michigan (Coursera)",
      image: "/certificates/AppliedMLinPython.jpg",
      description: "Advanced training in implementing supervised and unsupervised machine learning algorithms, model evaluation, and feature engineering using Scikit-Learn."
    },
    {
      title: "Cloud Computing & Distributed Systems",
      issuer: "IIT Kharagpur / NPTEL",
      image: "/certificates/CloudComputing-DistributionSystems.jpg",
      description: "Rigorous certification covering virtualization architectures, resource management, cloud storage models, distributed systems design, and map-reduce algorithms."
    },
    {
      title: "Linpack Club Hackathon",
      issuer: "Linpack Club, VIT Bhopal",
      image: "/certificates/LinpackClubHackathon.png",
      description: "Collaborative software development sprint focused on building scalable computing paradigms, performance tuning, and algorithm optimizations."
    }
  ];

  return (
    <section id="certificates" className="py-16 text-left scroll-reveal reveal-on-scroll w-full">
      <div className="max-w-[1200px] mx-auto px-6 md:px-16 space-y-12 w-full">
        <div className="text-center">
          <h2 className="font-headline-md text-2xl sm:text-3xl font-bold text-white flex items-center justify-center gap-3">
            Licenses &amp; <span className="text-[#2e66ff]">Certifications</span>
          </h2>
          <div className="h-1 w-20 bg-[#2e66ff] mx-auto mt-4 rounded-full"></div>
          <p className="text-[#c3c5d8] mt-4 font-body-md text-xs sm:text-sm">
            Click any certificate to view it full screen.
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {certificates.map((cert, idx) => (
            <div
              key={idx}
              onClick={() => setActiveCert(cert)}
              className="group glass-card rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-[#2e66ff]/5 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#131b2e] relative border-b border-[#434655]/30">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 select-none"
                />
                <div className="absolute top-3 left-3 bg-[#060e20]/80 backdrop-blur-md text-[#b6c4ff] border border-[#434655]/50 text-[10px] font-bold px-2 py-0.5 rounded font-label-md">
                  {cert.issuer}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1326]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-[#2e66ff] text-white p-3 rounded-full shadow-lg scale-90 group-hover:scale-100 transition-transform duration-300 flex items-center justify-center">
                    <span className="material-symbols-outlined text-2xl">zoom_in</span>
                  </div>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-2 bg-[#171f33]/30">
                <div className="space-y-1">
                  <h3 className="font-headline-sm text-sm sm:text-base font-bold text-white group-hover:text-[#2e66ff] transition-colors leading-tight">
                    {cert.title}
                  </h3>
                  <p className="text-[#8d90a1] text-xs font-medium">
                    {cert.issuer}
                  </p>
                </div>
                <p className="text-xs text-[#c3c5d8] leading-relaxed line-clamp-2">
                  {cert.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
