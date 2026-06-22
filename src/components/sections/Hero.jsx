import React, { useState, useEffect, useRef } from 'react';

export default function Hero() {
  const portraitUrl = "/pictures/rishav_portrait.jpeg";

  const [typedText, setTypedText] = useState('');
  const fullText = "AI Engineer";
  const typingSpeed = 150;
  const deletingSpeed = 100;
  const delayAfterType = 2000;
  const delayAfterDelete = 500;

  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    let timer;
    let isDeleting = false;
    let textIndex = 0;

    const handleTick = () => {
      if (!isDeleting) {
        setTypedText(fullText.substring(0, textIndex + 1));
        textIndex++;

        if (textIndex === fullText.length) {
          isDeleting = true;
          timer = setTimeout(handleTick, delayAfterType);
        } else {
          timer = setTimeout(handleTick, typingSpeed);
        }
      } else {
        setTypedText(fullText.substring(0, textIndex - 1));
        textIndex--;

        if (textIndex === 0) {
          isDeleting = false;
          timer = setTimeout(handleTick, delayAfterDelete);
        } else {
          timer = setTimeout(handleTick, deletingSpeed);
        }
      }
    };

    timer = setTimeout(handleTick, typingSpeed);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      
      // Calculate mouse offset relative to the center of the hero section
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const offsetX = e.clientX - centerX;
      const offsetY = e.clientY - centerY;
      
      // We scale the offset to a small transition (max 18px translation)
      // Normalize based on viewport half-dimensions
      const maxMove = 18;
      
      const moveX = (offsetX / (window.innerWidth / 2)) * maxMove;
      const moveY = (offsetY / (window.innerHeight / 2)) * maxMove;
      
      setCoords({ x: moveX, y: moveY });
      setIsHovered(true);
    };

    const handleMouseLeave = () => {
      setCoords({ x: 0, y: 0 });
      setIsHovered(false);
    };

    const heroEl = heroRef.current;
    if (heroEl) {
      heroEl.addEventListener('mousemove', handleMouseMove);
      heroEl.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (heroEl) {
        heroEl.removeEventListener('mousemove', handleMouseMove);
        heroEl.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <section 
      ref={heroRef}
      id="hero" 
      className="relative min-h-[70vh] py-12 md:py-20 overflow-hidden reveal-on-scroll flex flex-col justify-center w-full"
    >
      {/* Decorative Blur Background */}
      <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-gradient-to-tr from-[#2e66ff]/5 to-transparent rounded-full filter blur-[100px] pointer-events-none"></div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-16 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          {/* Hero Left Content (Text) */}
          <div className="lg:col-span-7 space-y-6 flex flex-col items-start text-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2e66ff]/10 border border-[#2e66ff]/30 text-[#b6c4ff] font-label-md text-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2e66ff] animate-pulse"></span>
              Available for AI Engineering Roles
            </div>
            
            <h1 className="font-display-lg text-4xl sm:text-5xl lg:text-6xl font-bold text-[#dae2fd] leading-tight tracking-tight">
              Aspiring <span className="text-[#2e66ff] bg-gradient-to-r from-[#2e66ff] to-[#00eefc] bg-clip-text text-transparent typing-cursor pr-1">{typedText || '\u200B'}</span>
            </h1>
            
            <p className="font-body-lg text-base sm:text-lg text-[#c3c5d8] max-w-xl leading-relaxed">
              Developing scalable AI solutions using NLP, Machine Learning, and Computer Vision. Bridging the gap between complex algorithms and real-world efficiency.
            </p>
            
          <div className="flex flex-col sm:flex-row gap-4 pt-4 w-full sm:w-auto">
              <a 
                href="#education" 
                className="flex-1 sm:flex-initial text-center bg-[#2e66ff] text-white hover:bg-[#2e66ff]/90 px-8 py-3.5 rounded font-label-md text-sm scale-95 active:scale-90 transition-all font-semibold shadow-lg shadow-[#2e66ff]/20"
              >
                View Journey
              </a>
              <a 
                href="#contact" 
                className="flex-1 sm:flex-initial text-center border border-[#b6c4ff]/50 text-[#b6c4ff] hover:bg-[#b6c4ff]/10 hover:text-white px-8 py-3.5 rounded font-label-md text-sm scale-95 active:scale-90 transition-all"
              >
                Contact Me
              </a>
              <a
                href="/Rishav_Mandal_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial text-center inline-flex items-center justify-center gap-2 border border-[#2e66ff]/60 text-[#2e66ff] hover:bg-[#2e66ff]/10 hover:border-[#2e66ff] px-8 py-3.5 rounded font-label-md text-sm scale-95 active:scale-90 transition-all font-semibold"
              >
                <span className="material-symbols-outlined text-base">open_in_new</span>
                View CV
              </a>
            </div>
          </div>

          {/* Hero Right Content (Interactive Portrait) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-center order-1 lg:order-2 w-full lg:pr-8">
            <div className="relative group" style={{ perspective: '1000px' }}>
              {/* Ambient background glow that moves opposite to attract the mouse slightly, reinforcing the 3D parallax effect */}
              <div 
                style={{
                  transform: `translate3d(${coords.x * -0.4}px, ${coords.y * -0.4}px, 0)`,
                  transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.5s ease'
                }}
                className="absolute -inset-4 bg-gradient-to-tr from-[#2e66ff] to-[#00eefc] rounded-3xl blur-2xl opacity-20 group-hover:opacity-35 transition-opacity duration-500"
              />
              
              {/* The main interactive image frame */}
              <div 
                style={{
                  transform: `translate3d(${coords.x}px, ${coords.y}px, 0) rotateY(${coords.x * 0.45}deg) rotateX(${-coords.y * 0.45}deg)`,
                  transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.5s ease'
                }}
                className="relative w-full max-w-[320px] aspect-square rounded-3xl overflow-hidden shadow-2xl"
              >
                <img 
                  alt="Rishav Mandal portrait" 
                  className="w-full h-full object-cover rounded-3xl select-none pointer-events-none"
                  src={portraitUrl}
                  onError={(e) => {
                    e.target.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23131b2e'/><text x='50' y='50' fill='%23dae2fd' dominant-baseline='middle' text-anchor='middle'>Hero Image</text></svg>";
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
