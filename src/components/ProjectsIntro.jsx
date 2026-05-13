import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ProjectsIntro = () => {
  const sectionRef = useRef(null);
  const textGroupRef = useRef(null);
  const backgroundNumbersRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Fade-up reveal on scroll
      gsap.from(textGroupRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse"
        },
        y: 80,
        opacity: 0,
        duration: 1.8,
        ease: "power3.out"
      });

      // Ultra-subtle continuous floating motion
      gsap.to(textGroupRef.current, {
        y: -15,
        duration: 6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: 0.5
      });

      // Sub-layer Parallax: Massive numbers drift slowly rightwards during vertical scroll
      gsap.to(backgroundNumbersRef.current, {
        xPercent: 25,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full min-h-screen bg-[#050505] flex items-center justify-center overflow-hidden font-sans"
    >
      {/* Cinematic Noise Texture Overlay */}
      <div 
        className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none mix-blend-screen z-0" 
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      ></div>

      {/* Subtle Central Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] md:w-[40vw] md:h-[40vw] bg-[#ff5a1f] rounded-full blur-[150px] opacity-[0.07] pointer-events-none z-0"></div>

      {/* Top Left Accent Dot */}
      <div className="absolute top-12 left-8 md:top-20 md:left-16 flex items-center z-20">
        <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-[#ff5a1f] shadow-[0_0_12px_rgba(255,90,31,0.9)]"></div>
      </div>

      {/* Top Right Subtle Text */}
      <div className="absolute top-12 right-8 md:top-20 md:right-16 z-20">
        <p className="text-gray-500/80 text-xs md:text-sm tracking-[0.2em] font-medium">(Portfolio)</p>
      </div>

      {/* Main Typography Composition */}
      <div ref={textGroupRef} className="relative z-10 w-full max-w-[90rem] mx-auto px-6 md:px-12 flex flex-col justify-center items-start mt-12 md:mt-0">
        
        {/* Top Line: PROJECTS I */}
        <h2 className="text-[clamp(3.5rem,11vw,14rem)] font-black text-[#d4d4d4] leading-[0.85] tracking-[-0.03em] uppercase drop-shadow-2xl select-none">
          Projects I
        </h2>
        
        {/* Bottom Group: WORKED ON & 16-25 */}
        <div className="ml-[10%] md:ml-[25%] lg:ml-[30%] flex flex-col relative mt-2 md:mt-0">
          
          {/* Second Line: WORKED ON */}
          <h2 className="text-[clamp(3.5rem,11vw,14rem)] font-black text-[#d4d4d4] leading-[0.85] tracking-[-0.03em] uppercase drop-shadow-2xl select-none relative z-10">
            Worked On
          </h2>
          
          {/* Faded Number Behind */}
          <div ref={backgroundNumbersRef} className="relative self-start mt-[-2%] md:mt-[-4%] lg:mt-[-6%] z-0 select-none">
            <span className="text-[clamp(4.5rem,12vw,16rem)] font-black text-[#131313] leading-none tracking-tighter drop-shadow-xl">
              16-25
            </span>
            <span className="text-[clamp(1.2rem,3vw,4rem)] text-[#ff5a1f] absolute top-[12%] -right-[12%] md:top-[15%] md:-right-[15%] font-black drop-shadow-[0_0_15px_rgba(255,90,31,0.5)]">
              ®
            </span>
          </div>

        </div>
        
      </div>
      
    </section>
  );
};

export default ProjectsIntro;
