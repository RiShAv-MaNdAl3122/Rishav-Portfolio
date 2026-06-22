import React from 'react';

export default function Projects() {
  const recruitAiImg = "/projects/RecruitAI.png";
  const imageBillImg = "/projects/ImageBill2RecordsCSV.jpg";
  
  const projectsData = [
    {
      title: "Recruit AI - AI Resume Screening Platform",
      category: "Full Stack AI & NLP Project",
      description: "An AI-powered resume screening platform that automates candidate evaluation, parsing, and ranking with NLP.",
      points: [
        "Developed an AI-powered resume screening platform to automate candidate evaluation and shortlisting.",
        "Implemented resume parsing and skill extraction using NLP techniques for structured candidate analysis.",
        "Designed secure email authentication and user management workflows using Firebase.",
        "Built a scalable backend architecture for resume uploads, analysis, and recruiter workflows."
      ],
      tags: ["Python", "NLP", "TrOCR", "FastAPI", "Firebase", "MySQL", "React"],
      image: recruitAiImg,
      link: "https://github.com/RiShAv-MaNdAl3122/ResumeScreener"
    },
    {
      title: "Image Bill 2 Records CSV",
      category: "Computer Vision & OCR",
      description: "Automated parsing tool converting physical bill images into structured CSV records using OpenCV and OCR.",
      points: [
        "Created an automated pipeline using computer vision techniques to detect and isolate invoice sections.",
        "Utilized adaptive image thresholding and pre-processing to optimize text recognition accuracy.",
        "Parsed and formatted tabular transaction data into structured CSV outputs."
      ],
      tags: ["OpenCV", "Paddle OCR", "Python", "Pandas", "NumPy"],
      image: imageBillImg,
      link: "https://github.com/RiShAv-MaNdAl3122/Image-Bill-2-Records-CSV"
    }
  ];

  return (
    <section id="projects" className="py-16 text-left scroll-reveal reveal-on-scroll w-full">
      <div className="max-w-[1200px] mx-auto px-6 md:px-16 space-y-12 w-full">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div>
            <h2 className="font-headline-md text-2xl sm:text-3xl font-bold text-white">Featured Projects</h2>
            <p className="text-[#c3c5d8] mt-2 font-body-md text-sm sm:text-base">Practical applications of AI and Web Tech</p>
          </div>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project, idx) => (
            <div key={idx} className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group shadow-xl hover:shadow-[#2e66ff]/5">
              <div className="space-y-4">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#131b2e] border-b border-[#434655]/30">
                  <img 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 select-none"
                    src={project.image}
                    onError={(e) => {
                      e.target.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23131b2e'/><text x='50' y='50' fill='%23dae2fd' dominant-baseline='middle' text-anchor='middle'>Project Image</text></svg>";
                    }}
                  />
                </div>
                <div className="p-5 sm:p-6 space-y-3">
                  <div className="font-label-md text-[11px] text-[#2e66ff] uppercase tracking-wider font-bold">{project.category}</div>
                  <h3 className="font-headline-sm text-xl font-bold text-white group-hover:text-[#2e66ff] transition-colors">{project.title}</h3>
                  <p className="text-[#c3c5d8] text-sm leading-relaxed">{project.description}</p>
                  {project.points && (
                    <ul className="text-xs text-[#a5a8be] space-y-1.5 list-disc list-outside mt-2.5 pl-4">
                      {project.points.map((pt, i) => (
                        <li key={i} className="leading-relaxed">{pt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
              
              <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-2 flex flex-col gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 bg-[#171f33] text-[#b6c4ff] rounded font-label-md text-[11px] border border-[#434655]/30">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="pt-2 border-t border-[#434655]/30 flex items-center justify-between">
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-1 text-sm font-label-md text-white hover:text-[#b6c4ff] transition-colors"
                  >
                    GitHub Repo <span className="material-symbols-outlined text-sm">launch</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
