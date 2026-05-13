import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Navbar = () => {
  const textRefs = useRef([]);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Entrance animation for Navbar
      gsap.from(".nav-item", {
        y: -20,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.5
      });

      // Loop animation for Col 1
      const texts = textRefs.current;
      if (texts.length > 0) {
        let currentIndex = 0;
        
        gsap.set(texts, { y: 20, opacity: 0 });
        gsap.set(texts[0], { y: 0, opacity: 1 });

        function playNext() {
          if (!texts[currentIndex]) return;
          const currentText = texts[currentIndex];
          const nextIndex = (currentIndex + 1) % texts.length;
          const nextText = texts[nextIndex];

          const tl = gsap.timeline({
            onComplete: () => {
              currentIndex = nextIndex;
              gsap.delayedCall(3, playNext);
            }
          });

          tl.to(currentText, { y: -20, opacity: 0, duration: 0.6, ease: "power3.inOut" }, 0);
          tl.set(nextText, { y: 20, opacity: 0 }, 0);
          tl.to(nextText, { y: 0, opacity: 1, duration: 0.6, ease: "power3.inOut" }, 0);
        }

        gsap.delayedCall(3.5, playNext); // start loop after entrance
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full p-6 md:p-8 lg:p-12 z-50">
      <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-4 items-center text-xs md:text-sm tracking-wide font-light">
        
        {/* Col 1 */}
        <div className="nav-item justify-self-start relative h-[20px] w-[140px] overflow-hidden flex items-center">
          <span 
            ref={el => textRefs.current[0] = el}
            className="absolute left-0 font-bold text-white uppercase tracking-wider will-change-transform"
          >
            LEESHARK
          </span>
          <span 
            ref={el => textRefs.current[1] = el}
            className="absolute left-0 text-gray-400 will-change-transform whitespace-nowrap"
          >
            Good morning!
          </span>
        </div>

        {/* Col 2 */}
        <div className="ml-[-50%] nav-item hidden md:flex justify-self-center items-center gap-2">
          <span className="font-bold text-white">Socials</span>
          <span className="text-gray-600">/</span>
          <a href="https://www.linkedin.com/in/leeshark-p-1a9642291/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">li</a>
          <span className="text-gray-600">/</span>
          <a href="https://github.com/leeshark21/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">git</a>
          <span className="text-gray-600">/</span>
          <a href="https://www.instagram.com/leeshark_/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">ig</a>
        </div>

        {/* Col 3 */}
        <div className="ml-[70%] nav-item hidden md:flex justify-self-center items-center gap-3">
          <a href="#" className="font-bold text-white">Index</a>
          <span className="text-gray-600">/</span>
          <a href="#" className="text-gray-400 hover:text-white transition-colors">About</a>
          <span className="text-gray-600">/</span>
          <a href="#" className="text-gray-400 hover:text-white transition-colors">Projects</a>
        </div>

        {/* Col 4 */}
        <div className="nav-item justify-self-end">
          <a href="#" className="font-bold text-white relative after:content-[''] after:absolute after:-bottom-[2px] after:left-0 after:w-full after:h-[1px] after:bg-white hover:after:w-0 after:transition-all after:duration-300">
            Let's talk!
          </a>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
