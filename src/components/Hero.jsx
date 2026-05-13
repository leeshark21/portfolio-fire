import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import heroBgAsset from '../assets/hero-bg.png';
import heroImageAsset from '../assets/hero.png';

gsap.registerPlugin(ScrollTrigger);

const animatedTexts = [
  "WEB DEV",
  "FREELANCE",
  "UI DESIGN",
  "FRONTEND",
  "CREATIVE"
];

const Hero = () => {
  const wordsRef = useRef([]);
  const introTextRef = useRef(null);
  const textContentRef = useRef(null);
  const heroScreenRef = useRef(null);
  const heroBgRef = useRef(null);
  const heroBgSceneRef = useRef(null);
  const heroBgImgRef = useRef(null);
  const cinematicOverlayRef = useRef(null);
  const secondSectionRef = useRef(null);

  useEffect(() => {
    // ── 🌌 STEREOSCOPIC 3D HOVER ENGINE (High-Fidelity Depth & Recovery) ────────────
    const handleMouseMove = (e) => {
      // Normalize coordinates to center-origin (ranges -0.5 to 0.5)
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;

      // 1. Background Layer: Pulled backward and drifts slightly opposite
      if (heroBgSceneRef.current) {
        gsap.to(heroBgSceneRef.current, {
          x: x * -15,
          y: y * -15,
          z: -40,                // Physical Z-depth separation!
          rotationY: x * 3,      // Soft ambient tilt
          rotationX: y * -3,
          duration: 1.4,
          ease: "power2.out",
          overwrite: "auto"
        });
      }

      // 2. Foreground Portrait: Floats forward and tilts dynamically towards cursor
      if (heroBgImgRef.current) {
        gsap.to(heroBgImgRef.current, {
          x: x * 32,
          y: y * 32,
          z: 60,                 // Elevated Z-depth floats above room!
          rotationY: x * 12,      // Deep, rich 3D rotation
          rotationX: y * -12,
          transformPerspective: 1000,
          duration: 1.2,
          ease: "power2.out",
          overwrite: "auto"
        });
      }
    };

    // 3. Smooth Settlement: Reset to perfect absolute zero on interaction end
    const handleMouseLeave = () => {
      if (heroBgSceneRef.current) {
        gsap.to(heroBgSceneRef.current, {
          x: 0, y: 0, z: 0, rotationY: 0, rotationX: 0, duration: 1.6, ease: "power3.out", overwrite: "auto"
        });
      }
      if (heroBgImgRef.current) {
        gsap.to(heroBgImgRef.current, {
          x: 0, y: 0, z: 0, rotationY: 0, rotationX: 0, duration: 1.4, ease: "power3.out", overwrite: "auto"
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    const ctx = gsap.context(() => {

      // 🔄 TWO-WAY INFINITE LOOP (Carousel Reverse Loopback)
      ScrollTrigger.create({
        start: 0,
        end: 2,
        onLeaveBack: () => {
          // When user scrolls UP past the Hero, teleports to the end of the Footer!
          const originalStyle = document.documentElement.style.scrollBehavior;
          document.documentElement.style.scrollBehavior = 'auto'; // Instantly disable smooth scroll
          const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
          window.scrollTo(0, maxScroll - 3); // Snap back to exactly where the footer visual bridge is 100% active
          document.documentElement.style.scrollBehavior = originalStyle; // Re-enable style
        }
      });

      // ── Animated word loop (text only, no scroll) ──────────────────────
      const words = wordsRef.current;
      let currentIndex = 0;

      gsap.set(words, { opacity: 0, y: -60, rotation: -5 });
      gsap.set(words[0], { opacity: 1, y: 0, rotation: 0 });

      function playNext() {
        if (!words[currentIndex]) return;
        const currentWord = words[currentIndex];
        const nextIndex = (currentIndex + 1) % words.length;
        const nextWord = words[nextIndex];

        const textTl = gsap.timeline({
          onComplete: () => {
            currentIndex = nextIndex;
            gsap.delayedCall(1.5, playNext);
          }
        });

        textTl.to(currentWord, {
          y: 60,
          rotation: 5,
          opacity: 0,
          duration: 0.8,
          ease: "power3.inOut"
        }, 0);

        textTl.set(nextWord, { y: -60, rotation: -5, opacity: 0 }, 0);
        textTl.to(nextWord, {
          y: 0,
          rotation: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.inOut"
        }, 0);
      }

      gsap.delayedCall(1.5, playNext);

      // ── Initial text reveal (entrance only) ────────────────────────────
      gsap.from(".reveal-element", {
        y: 100,
        opacity: 0,
        duration: 1.5,
        stagger: 0.15,
        ease: "power4.out",
        delay: 0.2
      });

      // ── Hero text scrolls upward — pinned, opacity always 1 ────────────
      if (heroScreenRef.current) {
        gsap.to(heroScreenRef.current, {
          yPercent: -80,
          opacity: 1,          // locked — never fades
          ease: "none",
          scrollTrigger: {
            trigger: heroScreenRef.current,
            start: "top top",
            end: "+=200%",
            pin: true,
            scrub: 1.5,
            invalidateOnRefresh: true,
            pinSpacing: true,  // keeps natural document height so next section follows correctly
          }
        });
      }

      // ── Word-by-word scroll reveal for Intro Text ──────────────────────
      if (introTextRef.current) {
        const wordSpans = introTextRef.current.querySelectorAll('.word-span');

        gsap.set(wordSpans, { color: "#4b5563", opacity: 0.3, filter: "blur(4px)" });

        gsap.to(wordSpans, {
          scrollTrigger: {
            trigger: introTextRef.current,
            start: "top 90%",
            end: "bottom 60%",
            scrub: 1,
          },
          color: "#ffffff",
          opacity: 1,
          filter: "blur(0px)",
          stagger: 0.5,
          ease: "power1.out"
        });
      }

      // ── Enhanced Cinematic Background Scroll Animation ─────────────────
      const heroBg = heroBgRef.current;
      const heroBgImg = heroBgImgRef.current;
      const cinematicOverlay = cinematicOverlayRef.current;

      if (heroBg && heroBgImg && cinematicOverlay) {
        // 1. Continuous smooth background image zoom and parallax across total scroll
        gsap.fromTo(heroBgImg,
          {
            scale: 1,
            yPercent: 0,
          },
          {
            scale: 1.25, // Zoom to 1.25 as requested
            yPercent: 8, // Subtle cinematic parallax
            ease: "none",
            scrollTrigger: {
              trigger: textContentRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: true, // Continuous smooth scrub
              invalidateOnRefresh: true,
            }
          }
        );

        // Complementary 3D layered parallax for ambient scene background
        if (heroBgSceneRef.current) {
          gsap.fromTo(heroBgSceneRef.current,
            {
              scale: 1,
              yPercent: 0,
            },
            {
              scale: 1.1,
              yPercent: 4, // Moves slower than foreground (8) for absolute physical parallax!
              ease: "none",
              scrollTrigger: {
                trigger: textContentRef.current,
                start: "top top",
                end: "bottom bottom",
                scrub: true,
                invalidateOnRefresh: true,
              }
            }
          );
        }

        // 2. Dark black cinematic overlay: starts ONLY when second section enters viewport
        if (secondSectionRef.current) {
          gsap.fromTo(cinematicOverlay,
            { opacity: 0 },
            {
              opacity: 1.0, // Complete full dark black immersion
              ease: "power1.out",
              scrollTrigger: {
                trigger: secondSectionRef.current,
                start: "top bottom", // Starts exactly when second section enters viewport
                end: "bottom center", // Gradually darkens while scrolling deeper into second section
                scrub: true, // Smooth responsive scrub
                invalidateOnRefresh: true,
              }
            }
          );
        }

        // 3. Fade out the fixed background wrapper when completely exiting the Hero
        // Ensures subsequent elements are completely normal and not affected
        gsap.to(heroBg, {
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: textContentRef.current,
            start: "bottom 20%",
            end: "bottom top",
            scrub: true,
          }
        });
      }

    }, textContentRef);

    return () => {
      ctx.revert();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <>
      {/* ── Premium Cinematic Hero Background ───────────────────────────── */}
      <div
        ref={heroBgRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          backgroundColor: '#050505',
        }}
      >
        {/* Main Background Image Wrapper — Combines two layers for unmatched cinematic depth */}
        <div
          style={{
            width: '100%',
            height: '100%',
            position: 'relative',
            perspective: '1200px',
            transformStyle: 'preserve-3d',
            willChange: 'transform',
            transformOrigin: 'center center',
          }}
        >
          {/* 1. Ambient Scene Background (hero-bg.png) */}
          <img
            ref={heroBgSceneRef}
            src={heroBgAsset}
            alt=""
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              display: 'block',
              transformOrigin: 'center center',
              willChange: 'transform',
            }}
          />
          
          {/* 2. Hero Foreground Portrait (hero.png) */}
          <img
            ref={heroBgImgRef} // Keyed to original GSAP ref
            src={heroImageAsset}
            alt=""
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              display: 'block',
              transformOrigin: 'center center',
              willChange: 'transform',
            }}
          />
        </div>

        {/* Premium Subtle Vignette Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle, rgba(0,0,0,0) 20%, rgba(5,5,5,0.75) 100%)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        {/* Cinematic Dark Overlay (Fades in on Scroll) */}
        <div
          ref={cinematicOverlayRef}
          style={{
            position: 'absolute',
            inset: 0,
            background: '#050505',
            opacity: 0,
            pointerEvents: 'none',
            zIndex: 2,
            willChange: 'opacity',
          }}
        />

        {/* Subtle Cinematic Noise/Film Grain */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 250 250' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            opacity: 0.035,
            mixBlendMode: 'overlay',
            pointerEvents: 'none',
            zIndex: 3,
          }}
        />
      </div>

      {/* ── Scrollable text layer ─────────────────────────────────────────
          Sits above the fixed background; scrolls naturally with the page */}
      <div
        ref={textContentRef}
        className="relative text-white"
        style={{
          zIndex: 10,
          overflowX: 'hidden',
          background: 'transparent',
        }}
      >

        {/* ── Hero screen – initial viewport ─────────────────────────── */}
        <div
          ref={heroScreenRef}
          className="relative w-full flex flex-col md:flex-row justify-end md:justify-between items-start md:items-end p-6 md:p-12 lg:p-16 pb-24 md:pb-12 lg:pb-12"
          style={{ minHeight: '100vh', overflow: 'visible' }}
        >
          {/* Left — main headline */}
          <div className="relative z-10 pointer-events-auto w-full max-w-[100%] md:max-w-xl lg:max-w-3xl ml-[-5%] mb-[-4%] md:mb-0">

            <div style={{ overflow: 'visible', marginBottom: '0.5rem' }}>
              <div className="flex items-center gap-3 reveal-element">
                <div className="w-2 h-2 rounded-full bg-[#ff5a1f] shadow-[0_0_10px_rgba(255,90,31,0.8)]" />
                <p className="text-sm md:text-base text-gray-400 font-normal tracking-wide">Hi there! this is</p>
              </div>
            </div>

            <div style={{ overflow: 'visible', marginBottom: '1rem' }}>
              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold tracking-tight reveal-element">
                <span className="text-white">Lee </span>
                <span className="text-gray-500 font-light">Shark</span>
              </h2>
            </div>

            {/* Large layered typography */}
            <h1
              className="font-black tracking-tighter uppercase flex flex-col drop-shadow-2xl"
              style={{
                fontSize: 'clamp(3rem, 9vw, 5.5rem)',
                lineHeight: 0.85,
                overflow: 'visible',
              }}
            >
              <div style={{ overflow: 'visible', paddingTop: '0.5rem' }}>
                <div className="reveal-element text-white">FULL STACK</div>
              </div>
              <div style={{ overflow: 'visible' }}>
                <div className="reveal-element text-white">DEVELOPER</div>
              </div>

              {/* Animated rotating word */}
              <div style={{ overflow: 'visible', marginTop: '0.25rem', paddingBottom: '1rem' }}>
                <div className="relative reveal-element" style={{ height: '1.1em' }}>
                  {animatedTexts.map((text, i) => (
                    <div
                      key={text}
                      ref={el => wordsRef.current[i] = el}
                      className="absolute top-0 left-0 text-[#ff5a1f] whitespace-nowrap will-change-transform"
                    >
                      {text}
                    </div>
                  ))}
                </div>
              </div>
            </h1>

          </div>

          {/* Right — descriptor block */}
          <div className="relative z-10 pointer-events-auto w-full md:w-[320px] text-[13px] text-gray-400 font-medium flex flex-col reveal-element">

            <div className="flex flex-col gap-2 mb-6">
              <p className="hover:text-white transition-colors cursor-pointer">Frontend Development</p>
              <p className="hover:text-white transition-colors cursor-pointer">Backend Development</p>
              <p className="hover:text-white transition-colors cursor-pointer">UI/UX Implementation</p>
            </div>

            <div className="w-full h-[1px] bg-gray-800/80 mb-6" />

            <a href="#contact" className="flex justify-between items-center text-white hover:text-[#ff5a1f] transition-colors cursor-pointer text-sm mb-6 group">
              <span className="underline underline-offset-4 decoration-gray-500 group-hover:decoration-[#ff5a1f]">How can I help?</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </a>

            <p className="text-gray-400 leading-relaxed mb-6 pr-4">
              I'm a dedicated full stack developer specialized in scalable web applications. I work with React, Node.js, Express &amp; MongoDB.
            </p>

            <div className="w-full h-[1px] bg-gray-800/80 mb-6" />

            <div className="flex items-center gap-6 text-gray-500">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="hover:text-white transition-colors cursor-pointer"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="hover:text-white transition-colors cursor-pointer"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="hover:text-white transition-colors cursor-pointer"><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" /></svg>
            </div>
          </div>
        </div>

        {/* ── Second screen – tech stack + intro text ─────────────────── */}
        <div
          ref={secondSectionRef}
          className="relative w-full text-white p-6 md:p-12 lg:p-16 flex flex-col lg:flex-row justify-center lg:justify-between items-center gap-12 lg:gap-0"
          style={{ minHeight: '100vh', overflow: 'visible', marginTop: '12.5rem' }}
        >
          {/* Left – Tech Stack */}
          <div className="w-full lg:w-[45%] pointer-events-auto flex flex-col gap-6 mt-16 lg:mt-0 ml-[-5%]">
            <div className="flex items-center gap-3">
              <p className="text-xl md:text-2xl font-bold text-white tracking-wide">Technologies I worked with</p>
              <div className="w-2 h-2 rounded-full bg-[#ff5a1f] shadow-[0_0_10px_rgba(255,90,31,0.8)]" />
            </div>
            <div className="w-full h-[1px] bg-gray-800/80 mb-2" />

            <div className="grid grid-cols-2 sm:grid-cols-3 w-full border-t border-l border-white/[0.03]">
              {[
                null,
                { name: 'React', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8"><circle cx="12" cy="12" r="2" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(135 12 12)" /></svg> },
                null,
                { name: 'Node.js', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" /></svg> },
                null,
                { name: 'Tailwind CSS', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg> },
                null,
                { name: 'MongoDB', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8"><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" /></svg> },
                null,
                { name: 'Next.js', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg> },
                null,
                { name: 'Express', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg> }
              ].map((tech, i) =>
                tech ? (
                  <div key={i} className="bg-white/[0.02] border-r border-b border-white/[0.03] p-6 flex flex-col items-center justify-center gap-4 hover:bg-white/[0.06] transition-colors duration-500 backdrop-blur-sm aspect-square cursor-pointer group">
                    <div className="text-gray-500 group-hover:text-white transition-colors duration-500">{tech.icon}</div>
                    <span className="text-gray-600 group-hover:text-gray-300 text-xs font-medium tracking-widest uppercase transition-colors duration-500">{tech.name}</span>
                  </div>
                ) : (
                  <div key={i} className="hidden sm:block bg-black/20 border-r border-b border-white/[0.03] aspect-square backdrop-blur-md" />
                )
              )}
            </div>
          </div>

          {/* Right – Intro text */}
          <div ref={introTextRef} className="w-full lg:w-[45%] pointer-events-auto flex flex-col gap-6 lg:gap-8 pb-12 lg:pb-0">
            <p className="text-gray-500 font-medium tracking-widest uppercase text-sm">(Intro)</p>

            <h3 className="text-3xl md:text-4xl lg:text-[2.5rem] font-semibold leading-tight tracking-tight">
              {"Web development should be intuitive, accessible, and empowering. I use modern frameworks to create solutions that resonate with users.".split(" ").map((word, i) => (
                <span key={`h3-${i}`} className="word-span inline-block mr-[0.22em]">{word}</span>
              ))}
            </h3>

            <p className="text-lg md:text-xl leading-relaxed font-light">
              {"By applying clean code, scalable architecture, and strategic planning, modern web applications".split(" ").map((word, i) => (
                <span key={`p1a-${i}`} className="word-span inline-block mr-[0.22em]">{word}</span>
              ))}
              {"improve user experience, increase engagement, and drive growth.".split(" ").map((word, i) => (
                <span key={`p1b-${i}`} className="word-span inline-block mr-[0.22em] font-normal">{word}</span>
              ))}
            </p>

            <p className="text-lg md:text-xl leading-relaxed font-light">
              {"My goal is to create digital experiences that are not only efficient but also enjoyable. I believe technology should be a positive force in people's lives.".split(" ").map((word, i) => (
                <span key={`p2-${i}`} className="word-span inline-block mr-[0.22em]">{word}</span>
              ))}
            </p>
          </div>
        </div>

      </div>
    </>
  );
};

export default Hero;
