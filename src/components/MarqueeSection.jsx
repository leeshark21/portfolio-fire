import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MarqueeSection = () => {
  const containerRef = useRef(null);
  const frontStripWrapperRef = useRef(null);
  const backStripWrapperRef = useRef(null);
  const frontStripRef = useRef(null);
  const backStripRef = useRef(null);
  const frontTween = useRef(null);
  const backTween = useRef(null);
  const [hovered, setHovered] = useState(null);

  const frontText = "FULL STACK DEVELOPMENT ✱ REACT JS ✱ NEXT JS ✱ NODE JS ✱ EXPRESS JS ✱ MONGODB ✱ UI/UX DESIGN ✱ GSAP ANIMATION ✱ RESPONSIVE WEBSITES ✱ FULL STACK DEVELOPMENT ✱";
  const backText = "WEB APPLICATIONS ✱ FRONTEND DEVELOPMENT ✱ BACKEND DEVELOPMENT ✱ API INTEGRATION ✱ MODERN UI DESIGN ✱ TAILWIND CSS ✱ PERFORMANCE OPTIMIZATION ✱ FREELANCER ✱ WEB APPLICATIONS ✱";

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Front Marquee Animation (Moves Left)
      frontTween.current = gsap.to(frontStripRef.current, {
        xPercent: -50,
        repeat: -1,
        duration: 35, 
        ease: 'none',
      });

      // Back Marquee Animation (Moves Right)
      backTween.current = gsap.fromTo(backStripRef.current, 
        { xPercent: -50 },
        {
          xPercent: 0,
          repeat: -1,
          duration: 45, 
          ease: 'none',
        }
      );

      // ✂️ SCISSOR PARALLAX ROTATION: Strips slowly cross-rotate as you scroll down!
      gsap.fromTo(backStripWrapperRef.current,
        { rotate: 4 },
        {
          rotate: 10,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          }
        }
      );

      gsap.fromTo(frontStripWrapperRef.current,
        { rotate: -4 },
        {
          rotate: -10,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const handleMouseEnter = (strip) => {
    setHovered(strip);
    if (strip === 'front') frontTween.current.pause();
    if (strip === 'back') backTween.current.pause();
  };

  const handleMouseLeave = (strip) => {
    setHovered(null);
    if (strip === 'front') frontTween.current.play();
    if (strip === 'back') backTween.current.play();
  };

  return (
    <div ref={containerRef} className="relative w-full min-h-[70vh] bg-[#050505] overflow-hidden flex flex-col items-center justify-center select-none">
      
      {/* Subtle orange glow in the center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] md:w-[30vw] md:h-[30vw] bg-[#ff5a1f] rounded-full blur-[120px] opacity-20 pointer-events-none"></div>

      {/* BACK MARQUEE STRIP */}
      <div 
        ref={backStripWrapperRef}
        className={`absolute top-1/2 left-1/2 origin-center w-[200vw] bg-[#111111] py-4 shadow-2xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] z-10
          ${hovered === 'front' ? 'opacity-20 blur-[8px] scale-95' : 'opacity-60 blur-[2px]'}
          ${hovered === 'back' ? 'opacity-100 blur-0 scale-105 z-30 bg-[#1a1a1a]' : ''}
        `}
        style={{ transform: `translate(-50%, -50%)` }}
        onMouseEnter={() => handleMouseEnter('back')}
        onMouseLeave={() => handleMouseLeave('back')}
      >
        <div 
          ref={backStripRef}
          className="flex whitespace-nowrap w-max cursor-pointer"
        >
          {/* Duplicate content for seamless infinite loop */}
          {[1, 2].map((idx) => (
            <div key={idx} className="flex items-center text-[clamp(2.5rem,5vw,5rem)] font-black tracking-tight text-white/70 px-4">
              {backText}&nbsp;
            </div>
          ))}
        </div>
      </div>

      {/* FRONT MARQUEE STRIP */}
      <div 
        ref={frontStripWrapperRef}
        className={`absolute top-1/2 left-1/2 origin-center w-[200vw] bg-[#ff5a1f] py-4 md:py-6 shadow-[0_0_50px_rgba(255,90,31,0.4)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] z-20
          ${hovered === 'back' ? 'opacity-30 blur-[8px] scale-95' : 'opacity-100 blur-0'}
          ${hovered === 'front' ? 'scale-105 shadow-[0_0_80px_rgba(255,90,31,0.6)]' : ''}
        `}
        style={{ transform: `translate(-50%, -50%)` }}
        onMouseEnter={() => handleMouseEnter('front')}
        onMouseLeave={() => handleMouseLeave('front')}
      >
        <div 
          ref={frontStripRef}
          className="flex whitespace-nowrap w-max cursor-pointer"
        >
          {/* Duplicate content for seamless infinite loop */}
          {[1, 2].map((idx) => (
            <div key={idx} className="flex items-center text-[clamp(3rem,6vw,6rem)] font-black tracking-tighter text-white px-4">
              {frontText}&nbsp;
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default MarqueeSection;
