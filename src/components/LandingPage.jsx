import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

const LandingPage = ({ onExploreClick }) => {
  const pageRef = useRef(null);
  const overlayRef = useRef(null);
  const bikeRef = useRef(null);
  const brandRef = useRef(null);
  const taglineRef = useRef(null);
  const btnRef = useRef(null);
  const badgeRef = useRef(null);
  const scanlineRef = useRef(null);
  const videoRef = useRef(null);
  const chromeImageRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Step 1: Dark overlay fades out — like a cinema curtain lifting
    tl.fromTo(overlayRef.current, { opacity: 1 }, { opacity: 0, duration: 1.2, ease: 'power2.inOut' });

    // Step 2: Video background fades in
    tl.fromTo(
      videoRef.current,
      { opacity: 0, scale: 1.1 },
      { opacity: 0.6, scale: 1, duration: 1.6, ease: 'expo.out' },
      '-=0.4'
    );

    // Later: Crossfade video to chrome image
    gsap.to(videoRef.current, { opacity: 0, duration: 1.5, delay: 4.5, ease: 'power2.inOut' });
    gsap.to(chromeImageRef.current, { opacity: 0.7, duration: 1.5, delay: 4.5, ease: 'power2.inOut' });

    // Step 3: Scanline sweep effect
    tl.fromTo(
      scanlineRef.current,
      { scaleX: 0, opacity: 0.6 },
      { scaleX: 1, opacity: 0, duration: 0.8, transformOrigin: 'left center', ease: 'power2.inOut' },
      '-=0.8'
    );

    // Step 4: Badge slides in from top-left
    tl.fromTo(
      badgeRef.current,
      { opacity: 0, x: -40, y: -20 },
      { opacity: 1, x: 0, y: 0, duration: 0.7 },
      '-=0.5'
    );

    // Step 5: Brand name letter-by-letter stagger
    tl.fromTo(
      brandRef.current.querySelectorAll('.char'),
      { opacity: 0, y: 50, rotateX: -40 },
      { opacity: 1, y: 0, rotateX: 0, stagger: 0.06, duration: 0.8, ease: 'back.out(1.4)' },
      '-=0.4'
    );

    // Step 6: Tagline slides up
    tl.fromTo(
      taglineRef.current,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.7 },
      '-=0.3'
    );

    // Step 7: Button pops in
    tl.fromTo(
      btnRef.current,
      { opacity: 0, scale: 0.8, y: 16 },
      { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: 'back.out(2)' },
      '-=0.2'
    );

    // Continuous subtle pulse on button
    gsap.to(btnRef.current, {
      boxShadow: '0 0 32px rgba(190,15,15,0.7), 0 0 64px rgba(190,15,15,0.25)',
      repeat: -1,
      yoyo: true,
      duration: 1.6,
      ease: 'sine.inOut',
      delay: 3,
    });
  }, []);

  const handleExplore = () => {
    const tl = gsap.timeline();
    tl.to(chromeImageRef.current, { scale: 1.08, opacity: 0.2, duration: 0.5, ease: 'power2.in' });
    tl.to(videoRef.current, { scale: 1.08, opacity: 0, duration: 0.5, ease: 'power2.in' }, 0);
    tl.to(pageRef.current, { scale: 0.96, opacity: 0, duration: 0.6, ease: 'power2.inOut' }, '-=0.2');
    tl.call(() => onExploreClick());
  };

  const brand = 'GT 650'.split('');

  return (
    <div ref={pageRef} className="h-screen w-full relative overflow-hidden bg-black origin-center">
      {/* Video background with animated gt650 */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover z-[2]"
        autoPlay
        muted
        loop
        playsInline
        src="/gtride.mp4"
        style={{ opacity: 0 }}
      />

      {/* Cinematic vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/70 pointer-events-none z-[3]" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60 pointer-events-none z-[3]" />

      {/* Scanline sweep effect */}
      <div
        ref={scanlineRef}
        className="absolute inset-x-0 top-1/2 h-[2px] bg-white/30 z-[5] pointer-events-none"
        style={{ transformOrigin: 'left center' }}
      />

      {/* Cinema darkness overlay (lifts on load) */}
      <div ref={overlayRef} className="absolute inset-0 bg-black z-[7] pointer-events-none" />

      {/* Main hero image — GT650 Chrome */}
      <div
        ref={chromeImageRef}
        className="absolute inset-0 z-[2]"
        style={{ opacity: 0 }}
      >
        <img
          src="/gt650.jpeg"
          alt="Royal Enfield Continental GT 650"
          className="w-full h-full object-cover object-[center_65%]"
          style={{ filter: 'brightness(0.75) contrast(1.1)' }}
          onError={(e) => {
            const img = e.target;
            if (img.dataset.errorFallback === '1') return;
            img.dataset.errorFallback = '1';
            img.src =
              'https://images.unsplash.com/photo-1614163901416-56360c6d9be7?auto=format&fit=crop&w=1200&q=80';
          }}
        />
        {/* Bottom dark gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
      </div>

      {/* Badge: Royal Enfield */}
      <div
        ref={badgeRef}
        className="absolute top-8 left-8 md:top-12 md:left-14 z-[8] flex items-center gap-3"
        style={{ opacity: 0 }}
      >
        <div className="w-[2px] h-8 bg-red-600" />
        <span className="text-white/80 text-xs font-semibold tracking-[0.25em] uppercase">
          Royal Enfield
        </span>
      </div>

      {/* Central text block */}
      <div className="relative z-[8] w-full h-full flex flex-col items-center justify-end pb-24 md:pb-32 text-center px-4">

        {/* Brand name with per-character animation */}
        <div
          ref={brandRef}
          className="overflow-hidden mb-3"
          style={{ perspective: '600px' }}
          aria-label="GT 650"
        >
          <div className="flex items-center justify-center gap-[0.04em]">
            {brand.map((char, i) => (
              <span
                key={i}
                className="char inline-block text-7xl md:text-[9rem] font-black tracking-tight leading-none text-white"
                style={{
                  fontFamily: "'Bebas Neue', 'Impact', sans-serif",
                  textShadow: '0 4px 40px rgba(0,0,0,0.8)',
                  opacity: 0,
                  display: char === ' ' ? 'inline-block' : undefined,
                  width: char === ' ' ? '0.45em' : undefined,
                }}
              >
                {char}
              </span>
            ))}
          </div>
        </div>

        {/* Tagline */}
        <p
          ref={taglineRef}
          className="text-gray-300 text-base md:text-xl font-light tracking-[0.18em] uppercase mb-10"
          style={{ opacity: 0 }}
        >
          Pure Motorcycling Tradition
        </p>

        {/* Explore Button */}
        <button
          ref={btnRef}
          onClick={handleExplore}
          className="px-10 py-4 border-2 border-white text-white font-bold text-sm tracking-[0.2em] uppercase rounded-full backdrop-blur-sm hover:bg-red-700 hover:border-red-700 transition-all duration-300 transform hover:scale-105"
          style={{
            opacity: 0,
            background: 'rgba(255,255,255,0.05)',
          }}
          id="explore-btn"
        >
          Explore GT 650
        </button>
      </div>

      {/* Bottom scroll hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[8] flex flex-col items-center gap-1 animate-bounce opacity-40">
        <span className="text-white text-[10px] tracking-widest uppercase">Scroll</span>
        <div className="w-[1px] h-6 bg-white" />
      </div>
    </div>
  );
};

export default LandingPage;
