import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeSection from './components/MarqueeSection';
import ProjectsIntro from './components/ProjectsIntro';
import ProjectsShowcase from './components/ProjectsShowcase';
import InfiniteFooterHeroBridge from './components/InfiniteFooterHeroBridge';

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  useEffect(() => {
    // 🚀 Initialize buttery-smooth inertial scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential curve
      direction: 'vertical',
      smooth: true,
      smoothTouch: false,
    });

    // Connect Lenis update loop to ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Hook into GSAP ticker
    const onTicker = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTicker);
      lenis.destroy();
    };
  }, []);
  return (
    <div className="bg-[#050505] min-h-screen text-white font-sans">
      <Navbar />
      <Hero />
      <MarqueeSection />
      <ProjectsIntro />
      <ProjectsShowcase />
      <InfiniteFooterHeroBridge />
    
    </div>
  )
}

export default App
