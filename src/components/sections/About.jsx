import React from 'react';

export default function About() {
  const imageUrl = "/pictures/rishav_bench.jpeg";

  return (
    <section id="about" className="w-full py-16 scroll-reveal reveal-on-scroll">
      <div className="max-w-[1200px] mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        {/* About Left Image */}
        <div className="order-2 lg:order-1 flex justify-center lg:justify-start w-full">
          <div className="w-full max-w-[400px] aspect-square rounded-2xl overflow-hidden rotate-2 hover:rotate-0 transition-transform duration-500 shadow-xl">
            <img 
              alt="Rishav working on AI models" 
              className="w-full h-full object-cover rounded-2xl select-none"
              style={{ objectPosition: '50% 32%' }}
              src={imageUrl}
              onError={(e) => {
                e.target.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23131b2e'/><text x='50' y='50' fill='%23dae2fd' dominant-baseline='middle' text-anchor='middle'>About Me</text></svg>";
              }}
            />
          </div>
        </div>

        {/* About Right Content */}
        <div className="space-y-6 order-1 lg:order-2 text-left">
          <h2 className="font-headline-md text-2xl sm:text-3xl font-bold flex items-center gap-3 text-white">
            <span className="text-[#2e66ff]">01.</span> About Me
          </h2>
          
          <div className="space-y-4 text-[#c3c5d8] font-body-md text-sm sm:text-base leading-relaxed text-left sm:text-justify">
            <p>
              I'm <span className="text-white font-semibold">Rishav Mandal</span>, an aspiring <span className="text-[#b6c4ff] font-semibold">AI & Machine Learning Engineer</span> from <span className="text-white font-medium">Kolkata, India</span>, pursuing a <span className="text-white font-medium">B.Tech in Computer Science & Engineering</span> at <span className="text-[#b6c4ff] font-medium">VIT Bhopal University</span> (2024–2028).
            </p>
            <p>
              My expertise spans <span className="text-white font-medium">Python, Machine Learning, NLP, Computer Vision, FastAPI</span>, and <span className="text-white font-medium">React</span>. I've built production-ready AI systems including <span className="text-[#b6c4ff] font-medium">Recruit AI</span> (an NLP-powered resume screening platform) and an <span className="text-[#b6c4ff] font-medium">automated invoice OCR pipeline</span>.
            </p>
            <p>
              Beyond engineering, I play <span className="text-white font-medium">electric guitar</span> at an intermediate level — a practice that continuously sharpens my <span className="text-white font-medium">creative pattern recognition</span> and <span className="text-white font-medium">focus</span>, skills I carry directly into problem-solving. I'm actively seeking roles in <span className="text-[#b6c4ff] font-semibold">AI/ML Engineering</span> and <span className="text-[#b6c4ff] font-semibold">Full-Stack AI Development</span> where I can deliver impact from day one.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
