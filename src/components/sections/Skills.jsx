import React from 'react';

export default function Skills() {
  const skillCategories = [
    {
      title: "AI / ML",
      icon: "psychology",
      iconColor: "text-[#00eefc]",
      badgeStyle: "border-[#00eefc]/30 text-[#00eefc] hover:bg-[#00eefc]/10",
      skills: ["NLP", "Computer Vision", "NumPy", "RAG", "LangChain","LangGraph", "Scikit-learn", "Pandas"]
    },
    {
      title: "Languages",
      icon: "code",
      iconColor: "text-[#2e66ff]",
      badgeStyle: "border-[#2e66ff]/30 text-[#b6c4ff] hover:bg-[#2e66ff]/10",
      skills: ["Python", "Java", "SQL", "JavaScript", "C++", "C"]
    },
    {
      title: "Tools & Frameworks",
      icon: "construction",
      iconColor: "text-[#b9c8de]",
      badgeStyle: "border-[#8d90a1]/30 text-[#c3c5d8] hover:bg-[#b9c8de]/10",
      skills: ["Git","GitHub", "FastAPI", "Flask", "Docker", "Firebase", "Express JS", "MySQL"]
    }
  ];

  return (
    <section id="skills" className="py-16 text-left scroll-reveal reveal-on-scroll w-full">
      <div className="max-w-[1200px] mx-auto px-6 md:px-16 space-y-12 w-full">
        <div className="text-center">
          <h2 className="font-headline-md text-2xl sm:text-3xl font-bold text-white flex items-center justify-center gap-3">
            Technical <span className="text-[#2e66ff]">Arsenal</span>
          </h2>
          <div className="h-1 w-20 bg-[#2e66ff] mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div key={category.title} className="p-5 sm:p-6 glass-card rounded-2xl space-y-6 shadow-xl flex flex-col justify-start">
              <div className="flex items-center gap-3">
                <span className={`material-symbols-outlined ${category.iconColor} text-2xl`}>
                  {category.icon}
                </span>
                <h3 className="font-headline-sm text-lg sm:text-xl font-bold text-white">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span 
                    key={skill} 
                    className={`px-3 py-1.5 sm:px-4 sm:py-2 border rounded-full font-label-md text-xs sm:text-sm font-medium transition-all duration-300 select-none cursor-default ${category.badgeStyle}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
