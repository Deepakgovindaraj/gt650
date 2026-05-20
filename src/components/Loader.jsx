import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Loader = ({ onComplete }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.to(containerRef.current, {
      opacity: 1,
      backdropFilter: 'blur(10px)',
      duration: 0.3,
    })
    .to(containerRef.current, {
      opacity: 0,
      backdropFilter: 'blur(0px)',
      duration: 0.3,
      delay: 0.7,
      onComplete: onComplete,
    });
  }, [onComplete]);

  return (
    <div ref={containerRef} className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 opacity-0 pointer-events-none">
       <div className="flex flex-col items-center">
         <div className="w-16 h-16 border-4 border-zinc-800 border-t-reRed rounded-full animate-spin"></div>
         <p className="mt-4 tracking-widest text-sm text-gray-400 uppercase font-light">Entering Experience</p>
       </div>
    </div>
  );
};

export default Loader;
