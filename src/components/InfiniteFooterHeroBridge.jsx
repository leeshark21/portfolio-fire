import React, { forwardRef, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import footerPhoto from '../assets/photo.png';
import heroBgAsset from '../assets/hero-bg.png';
import heroImageAsset from '../assets/hero.png';

gsap.registerPlugin(ScrollTrigger);

const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/leeshark_/' },
  { label: 'GitHub',    href: 'https://github.com/leeshark21/' },
  { label: 'LinkedIn',  href: 'https://www.linkedin.com/in/leeshark-p-1a9642291/' },
];

/**
 * InfiniteFooterHeroBridge — Cleaned & Optimized Cinematic Footer.
 * Keeps purely the essential static layout, layers, and premium styling.
 * Removes redundant scrolling logic, multi-step GSAP timelines, and unused assets.
 */
const InfiniteFooterHeroBridge = forwardRef(function InfiniteFooterHeroBridge(
  {
    className = '',
    footerPhotoSrc = footerPhoto,
  },
  ref
) {
  const containerRef = useRef(null);
  const darkOverlayRef = useRef(null);
  const ambientGradientsRef = useRef(null);
  const vignetteRef = useRef(null);
  const photoRef = useRef(null);
  const heroBridgeRef = useRef(null);
  const heroBridgeBgRef = useRef(null);
  const heroBridgeImgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (containerRef.current && darkOverlayRef.current && ambientGradientsRef.current && vignetteRef.current && photoRef.current && heroBridgeRef.current && heroBridgeBgRef.current && heroBridgeImgRef.current) {
        // ── Cinematic footer: enters warm orange → pins at fullscreen → transitions to black ──
        // Container starts at #050505 to blend seamlessly.
        // Pins the section in place at fullscreen and fades to absolute black over extra scroll distance.
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',         // Starts exactly when the footer fills the screen
            end: '+=100%',            // Pins for exactly 1 full viewport height of scroll
            pin: true,                // Professional GSAP pinning
            scrub: 1.2,               // Buttery smooth luxurious scrub
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              // ⚡ PERFECT INFINITE LOOP: Invisibly teleport scrollbar back to the top!
              if (self.progress >= 0.999) {
                const originalStyle = document.documentElement.style.scrollBehavior;
                document.documentElement.style.scrollBehavior = 'auto'; // Prevents smooth sliding back up
                window.scrollTo(0, 2);                                 // Teleport to 2px to allow two-way scroll-up detection
                document.documentElement.style.scrollBehavior = originalStyle; 
              }
            }
          }
        });

        // 1. Dedicated black overlay fades IN from below (z-[1]) — never touches photo
        tl.fromTo(darkOverlayRef.current,
          { opacity: 0 },
          { opacity: 1, ease: 'none', duration: 0.5 },
          0
        );

        // 2. Ambient orange gradients fade out, revealing darkness below
        tl.fromTo(ambientGradientsRef.current,
          { opacity: 1 },
          { opacity: 0, ease: 'none', duration: 0.5 },
          0
        );

        // 3. Vignette deepens for cinematic edge darkness
        tl.fromTo(vignetteRef.current,
          { opacity: 0.3 },
          { opacity: 1, ease: 'none', duration: 0.5 },
          0
        );

        // 4. All text elements (big text, paragraph, links, utility tags) explicitly start as solid white, transition to black, and fade out completely
        const textElements = containerRef.current.querySelectorAll('h3, h3 *, p, a, span, em');
        tl.fromTo(textElements,
          { color: "#ffffff", opacity: 1 },
          { color: "#000000", opacity: 0, ease: "none", duration: 0.5 },
          0
        );

        // 5. Thin dividers and rules smoothly fade out into absolute blackness
        const dividers = containerRef.current.querySelectorAll('.w-px, .h-px');
        tl.fromTo(dividers,
          { opacity: 1 },
          { opacity: 0, ease: "none", duration: 0.5 },
          0
        );

        // 6. ── EPIC 3D Photo Exit: Starts ONLY AFTER backgrounds are fully black ──
        tl.fromTo(photoRef.current,
          { 
            x: '0px', 
            z: 0, 
            rotationY: 0, 
            opacity: 1 
          },
          { 
            x: '100vw',          // Sweeps off the right side of the screen
            z: 400,             // Moves forward in Z-space ("come like 3d")
            rotationY: -40,     // Dramatic 3D turn
            opacity: 0,         // Vanishes at the edge
            ease: 'power1.in', 
            duration: 0.5 
          },
          0.5                  // Starts EXACTLY at the 50% mark after step 1-5 are fully complete!
        );

        // 7. ── CLONED HERO POP-UP: Sequenced 3D Entrance ──
        // 7a. Core bridge container reveals
        tl.fromTo(heroBridgeRef.current,
          { opacity: 0 },
          { opacity: 1, ease: 'none', duration: 0.1 },
          0.5
        );

        // 7b. Foreground portrait (hero.png) POPS UP FIRST
        tl.fromTo(heroBridgeImgRef.current,
          { 
            opacity: 0, 
            scale: 0.45, 
            z: -900, 
            rotationX: 20, 
            transformOrigin: 'center center',
            willChange: 'opacity, transform'
          },
          { 
            opacity: 1, 
            scale: 1, 
            z: 0, 
            rotationX: 0, 
            ease: 'power2.out', 
            duration: 0.4 
          },
          0.5                  // Pops up during first sequence half
        );

        // 7c. Ambient background (hero-bg.png) REVEALS SECOND
        tl.fromTo(heroBridgeBgRef.current,
          { 
            opacity: 0, 
            scale: 0.65, 
            z: -1200,
            willChange: 'opacity, transform'
          },
          { 
            opacity: 1, 
            scale: 1, 
            z: 0, 
            ease: 'power2.out', 
            duration: 0.4 
          },
          0.6                  // Reveals with a beautiful sequential lag
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={(node) => {
        containerRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      className={`relative w-full h-[100dvh] overflow-hidden isolate bg-[#050505] ${className}`}
      style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
      aria-label="Cinematic footer"
    >

        {/* ── Layer 0: Pure black underlay (fades IN on scroll, stays below photo) ── */}
        <div
          ref={darkOverlayRef}
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{ opacity: 0, willChange: 'opacity', backgroundColor: '#000000' }}
          aria-hidden
        />
      {/* ── Layer 1: Premium Orange ambient radial gradients ────────────────────────── */}
      <div
        ref={ambientGradientsRef}
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          willChange: 'opacity',
          background: [
            'radial-gradient(ellipse 130% 90% at 50% 55%, rgba(255,110,20,0.90) 0%, rgba(255,70,0,0.55) 40%, transparent 72%)',
            'radial-gradient(ellipse 70% 50% at 50% 100%, rgba(255,90,10,0.65) 0%, transparent 58%)',
            'radial-gradient(ellipse 50% 40% at 0% 50%, rgba(255,100,20,0.40) 0%, transparent 65%)',
            'radial-gradient(ellipse 50% 40% at 100% 50%, rgba(255,80,10,0.35) 0%, transparent 65%)',
          ].join(', '),
        }}
        aria-hidden
      />

      {/* ── Layer 2: Cinematic Vignette (soft start, deepens on scroll) ─────── */}
      <div
        ref={vignetteRef}
        className="pointer-events-none absolute inset-0 z-[3]"
        style={{
          opacity: 0.3,
          willChange: 'opacity',
          background: [
            'radial-gradient(circle at center, transparent 28%, rgba(0,0,0,0.90) 100%)',
            'linear-gradient(to bottom, rgba(0,0,0,0.40) 0%, transparent 25%, transparent 72%, rgba(0,0,0,0.85) 100%)',
          ].join(', '),
        }}
        aria-hidden
      />

      {/* ── Layer 3: Photo (Centered cinematic portrait with glow halo) ───────────────────── */}
      <div
        className="pointer-events-none absolute inset-0 z-[10] flex items-center justify-center"
        style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
        aria-hidden
      >
        {/* Photo glow halo */}
        <div
          className="absolute"
          style={{
            width: 'min(110vw, 900px)',
            height: 'min(110vh, 900px)',
            background: 'radial-gradient(ellipse at center, rgba(255,90,20,0.22) 0%, rgba(200,40,10,0.10) 45%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
        
        {/* Photo itself */}
        <div
          ref={photoRef}
          style={{
            width: 'min(100vw, 800px)',
            height: 'min(105vh, 860px)',
            position: 'relative',
            willChange: 'transform, opacity',
          }}
        >
          <img
            src={footerPhotoSrc}
            alt="Cinematic portrait"
            className="w-full h-full object-contain object-center"
            style={{ filter: 'contrast(1.08) brightness(0.92)' }}
          />
        </div>
      </div>

      {/* ── Layer 4: UI Shell (Absolute panels matching exact screen placement) ─────────────────── */}
      <div className="relative z-[15] h-full w-full">
        {/* Left social links panel */}
        <div
          className="pointer-events-auto absolute left-6 top-1/2 z-30 -translate-y-1/2 md:left-14 lg:left-16"
          style={{ willChange: 'color, opacity' }}
        >
          <div className="flex flex-col gap-10">
            {/* Thin vertical rule */}
            <div
              className="h-16 w-px self-center"
              style={{ background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.25))' }}
            />

            {/* Label */}
            <p className="text-[0.8rem] font-bold uppercase tracking-[0.52em] text-white">
              Connect
            </p>

            {/* Social links */}
            <div className="flex flex-col gap-5">
              {socials.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-[0.85rem] font-bold uppercase tracking-[0.38em] text-white transition-all duration-500 hover:translate-x-2 hover:text-[#ff5a1f]"
                >
                  <span
                    className="inline-block h-px w-5 bg-white/40 transition-all duration-500 group-hover:w-8 group-hover:bg-[#ff5a1f]"
                  />
                  {label}
                </a>
              ))}
            </div>

            {/* Divider */}
            <div className="h-px w-12 bg-white/30" />

            {/* Email */}
            <a
              href="mailto:hello@leeshark.com"
              className="group flex flex-col gap-1 text-[0.85rem] uppercase tracking-[0.42em] text-white transition-colors duration-500 hover:text-[#ff5a1f]"
            >
              <span className="font-bold text-white group-hover:text-[#ff5a1f]">
                hello@leeshark.com
              </span>
              <span className="text-white/60">Drop a message →</span>
            </a>

            {/* Bottom thin rule */}
            <div
              className="h-16 w-px self-center"
              style={{ background: 'linear-gradient(to top, transparent, rgba(255,255,255,0.35))' }}
            />

            {/* Copyright year */}
            <p className="text-[0.75rem] uppercase tracking-[0.5em] text-white">
              © {new Date().getFullYear()}
            </p>
          </div>
        </div>

        {/* Right text panel */}
        <div
          className="pointer-events-none absolute right-6 top-1/2 z-30 w-[min(320px,40vw)] -translate-y-1/2 text-right md:right-14 lg:right-16"
          style={{ willChange: 'color, opacity' }}
        >
          <p className="mb-3 text-[0.85rem] font-semibold uppercase tracking-[0.5em] text-white md:text-[0.9rem]">
            Available for work
          </p>
          <h3 className="mb-6 text-3xl font-light leading-[1.1] tracking-tight text-white drop-shadow-2xl md:text-[3.4rem]">
            Ready to build the{' '}
            <em className="font-bold not-italic text-white">next era</em>{' '}
            of digital experiences.
          </h3>
          <p className="text-[0.95rem] leading-relaxed font-light text-white md:text-lg">
            Let's create something extraordinary together. From interactive storytelling to high-performance web applications—the journey doesn't end here.
          </p>
          <div className="mt-8 flex justify-end gap-5 text-[0.85rem] font-medium uppercase tracking-[0.4em] text-white">
            <span>React</span>
            <span className="text-white/60">✦</span>
            <span>Node</span>
            <span className="text-white/60">✦</span>
            <span>GSAP</span>
          </div>
        </div>
      </div>

      {/* ── Layer 5: Cloned Hero Loop Bridge Layer (Pops UP in 3D to create visual loop) ─────── */}
      <div
        ref={heroBridgeRef}
        className="pointer-events-none absolute inset-0 z-[5] overflow-hidden bg-[#050505]"
        style={{
          opacity: 0,
          willChange: 'opacity, transform',
        }}
      >
        {/* Background Image Wrapper — Layered dual-images to match seamless visual loop */}
        <div className="absolute inset-0 z-0 flex items-center justify-center bg-[#050505]">
          {/* 1. Ambient Scene Background */}
          <img
            ref={heroBridgeBgRef}
            src={heroBgAsset}
            alt=""
            className="absolute inset-0 h-full w-full object-contain object-center"
          />
          {/* 2. Hero Foreground Portrait */}
          <img
            ref={heroBridgeImgRef}
            src={heroImageAsset}
            alt=""
            className="absolute inset-0 h-full w-full object-contain object-center"
          />
          {/* Premium Subtle Vignette Overlay */}
          <div className="absolute inset-0 z-[1]" style={{ background: 'radial-gradient(circle, rgba(0,0,0,0) 20%, rgba(5,5,5,0.75) 100%)' }} />
          {/* Subtle Cinematic Noise */}
          <div className="absolute inset-0 z-[2] opacity-[0.035]" style={{ mixBlendMode: 'overlay', backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 250 250\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} />
        </div>

        {/* Text overlay matching starting state of Hero */}
        <div className="relative z-10 h-full w-full flex flex-col md:flex-row items-start md:items-end justify-end md:justify-between p-6 md:p-12 lg:p-16 pb-24 md:pb-12">
          {/* Left - Headline clone */}
          <div className="w-full max-w-[100%] md:max-w-xl lg:max-w-3xl ml-[-5%] mb-[-4%] md:mb-0">
            <div className="mb-2 flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-[#ff5a1f] shadow-[0_0_10px_rgba(255,90,31,0.8)]" />
              <p className="text-sm font-normal tracking-wide text-gray-400 md:text-base">Hi there! this is</p>
            </div>
            <h2 className="mb-4 text-xl font-bold tracking-tight md:text-2xl lg:text-3xl">
              <span className="text-white">Lee </span>
              <span className="text-gray-500 font-light">Shark</span>
            </h2>
            <h1 className="flex flex-col font-black uppercase tracking-tighter drop-shadow-2xl" style={{ fontSize: 'clamp(3rem, 9vw, 5.5rem)', lineHeight: 0.85 }}>
              <span className="text-white">FULL STACK</span>
              <span className="text-white">DEVELOPER</span>
              <span className="mt-1 text-[#ff5a1f]">WEB DEV</span>
            </h1>
          </div>

          {/* Right - Descriptor block clone */}
          <div className="w-full text-[13px] font-medium text-gray-400 md:w-[320px]">
            <div className="mb-6 flex flex-col gap-2">
              <p>Frontend Development</p>
              <p>Backend Development</p>
              <p>UI/UX Implementation</p>
            </div>
            <div className="mb-6 h-[1px] w-full bg-gray-800/80" />
            <div className="mb-6 flex items-center justify-between text-white">
              <span className="underline decoration-gray-500 underline-offset-4">How can I help?</span>
              <span className="text-sm">→</span>
            </div>
            <p className="mb-6 leading-relaxed pr-4">
              I'm a dedicated full stack developer specialized in scalable web applications. I work with React, Node.js, Express &amp; MongoDB.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
});

InfiniteFooterHeroBridge.displayName = 'InfiniteFooterHeroBridge';
export default InfiniteFooterHeroBridge;
