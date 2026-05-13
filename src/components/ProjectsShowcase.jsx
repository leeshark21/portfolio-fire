import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "AI SaaS Dashboard",
    year: "2026",
    role: "Full Stack Developer",
    stack: ["React", "Node.js", "OpenAI"],
    description: "A comprehensive AI-powered analytics dashboard providing real-time data visualization and automated insights for enterprise teams.",
    link: "#",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Modern E-Commerce",
    year: "2025",
    role: "Lead Developer",
    stack: ["Next.js", "Tailwind", "Stripe"],
    description: "High-performance headless e-commerce platform with seamless payment integration and dynamic inventory management.",
    link: "#",
    image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?q=80&w=2064&auto=format&fit=crop"
  },
  {
    title: "School System",
    year: "2025",
    role: "Full Stack Engineer",
    stack: ["React", "Express", "MongoDB"],
    description: "Centralized administrative portal for educational institutions managing students, grades, and faculty workflows securely.",
    link: "#",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2064&auto=format&fit=crop"
  },
  {
    title: "Creative Portfolio",
    year: "2024",
    role: "Frontend Developer",
    stack: ["React", "GSAP", "Tailwind"],
    description: "Award-winning creative portfolio featuring cinematic animations, smooth scrolling, and an editorial design language.",
    link: "#",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2055&auto=format&fit=crop"
  }
];

const ProjectsShowcase = () => {
  const sectionRef = useRef(null);
  const contentWrapperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let ctx = gsap.context(() => {
      
      // Smooth Cinematic Entry Animation
      if (contentWrapperRef.current) {
        gsap.from(contentWrapperRef.current.children, {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          },
          y: 80,
          opacity: 0,
          duration: 1.5,
          stagger: 0.15,
          ease: "power3.out"
        });
      }

      // Project Scroll Pinning Engine
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=400%", // Pins for 4 viewport heights (1 per project)
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          // Map progress (0 to 1) to array index (0 to 3)
          const index = Math.min(
            projects.length - 1, 
            Math.floor(self.progress * projects.length)
          );
          setActiveIndex(index);
        }
      });

      // 🎭 IMAGE MASK PARALLAX: The active image floats subtly during container pinning
      gsap.to(".project-showcase-img", {
        yPercent: -10, // Soft vertical float inside masking frame
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=400%",
          scrub: true
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full h-screen bg-[#050505] text-white overflow-hidden font-sans">
      
      {/* Cinematic Noise Texture Overlay */}
      <div 
        className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none mix-blend-screen z-0" 
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      ></div>

      {/* Subtle Central Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] md:w-[40vw] md:h-[40vw] bg-[#ff5a1f] rounded-full blur-[150px] opacity-[0.05] pointer-events-none z-0"></div>

      <div ref={contentWrapperRef} className="absolute inset-0 w-full h-full">
        {/* LEFT COLUMN: Indicators */}
      <div className="hidden md:flex absolute left-8 md:left-16 top-1/2 -translate-y-1/2 flex-col gap-12 z-20">
        <div className="text-gray-500 font-medium tracking-widest flex flex-col gap-1">
          <span className="text-white text-2xl font-bold">0{activeIndex + 1}</span>
          <span className="text-sm border-t border-white/10 pt-1 mt-1">0{projects.length}</span>
        </div>

        <div className="flex flex-col gap-4">
          {projects.map((_, i) => (
            <div 
              key={i} 
              className={`w-[3px] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] rounded-full
                ${activeIndex === i ? 'h-16 bg-[#ff5a1f] shadow-[0_0_10px_rgba(255,90,31,0.5)]' : 'h-4 bg-white/10'}
              `}
            ></div>
          ))}
        </div>
      </div>

      {/* CENTER: Featured Image */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] md:w-[50vw] h-[55vh] md:h-[65vh] z-10 overflow-hidden shadow-2xl rounded-sm">
        {projects.map((proj, i) => (
          <div 
            key={i}
            className={`absolute inset-0 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]
              ${activeIndex === i ? 'opacity-100 scale-100 translate-y-0 z-10' : 'opacity-0 scale-105 translate-y-8 z-0'}
            `}
          >
            <img src={proj.image} alt={proj.title} className="project-showcase-img absolute -top-[10%] left-0 w-full h-[120%] object-cover filter grayscale-[40%] contrast-125 brightness-75 will-change-transform" />
            {/* Cinematic bottom gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-90"></div>
          </div>
        ))}
      </div>

      {/* RIGHT COLUMN: Project Details */}
      <div className="absolute right-4 md:right-16 top-[15%] md:top-1/2 md:-translate-y-1/2 w-[calc(100%-2rem)] md:w-[25vw] max-w-sm z-20 pointer-events-none">
        {projects.map((proj, i) => (
          <div 
            key={i}
            className={`absolute top-0 md:top-1/2 right-0 md:-translate-y-1/2 w-full flex flex-col gap-5 bg-[#050505]/70 backdrop-blur-md p-6 border border-white/5 rounded-lg transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] delay-75
              ${activeIndex === i ? 'opacity-100 translate-x-0 pointer-events-auto' : 'opacity-0 translate-x-12 pointer-events-none'}
            `}
          >
            {/* Year & Role */}
            <div className="border-b border-white/10 pb-4">
              <p className="text-[#ff5a1f] text-xs tracking-[0.2em] font-bold uppercase mb-2">{proj.year}</p>
              <p className="text-white text-lg md:text-xl font-medium tracking-wide">{proj.role}</p>
            </div>

            {/* Description */}
            <p className="text-gray-400 text-sm leading-relaxed font-light">
              {proj.description}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mt-2">
              {proj.stack.map(tech => (
                <span key={tech} className="text-xs text-gray-500 border border-white/10 bg-white/5 px-3 py-1.5 rounded-full">{tech}</span>
              ))}
            </div>

            {/* Live Link */}
            <a href={proj.link} className="mt-2 text-xs font-semibold tracking-widest uppercase text-white hover:text-[#ff5a1f] transition-colors flex items-center gap-2 group w-max">
              View Project
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
        ))}
      </div>

      {/* HUGE PROJECT TITLE (Bottom Left) */}
      <div className="absolute bottom-6 left-4 md:bottom-12 md:left-12 h-20 md:h-32 w-[90vw] md:w-[80vw] z-30 pointer-events-none">
        {projects.map((proj, i) => (
          <h2 
            key={i}
            className={`text-[clamp(2.5rem,7vw,7rem)] font-black uppercase tracking-tighter transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] absolute bottom-0 left-0 whitespace-nowrap drop-shadow-2xl
              ${activeIndex === i ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
            `}
          >
            {proj.title}
          </h2>
        ))}
      </div>
      </div>

    </section>
  );
};

export default ProjectsShowcase;
