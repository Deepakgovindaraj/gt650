import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Footer from './Footer';
import EnhancedAccessories from './accessories/EnhancedAccessories';
import { Link, useLocation } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const GT650_HERITAGE = [
  {
    title: 'Café Racer DNA',
    tag: 'Since 1965',
    desc: 'Clip-on bars, rear-set footpegs, and a sculpted 12.5L tank — the GT silhouette is unmistakably British café racer.',
    img: '/DNA.webp',
    fallback: '/DNA.webp',
  },
  {
    title: 'Parallel Twin Heart',
    tag: '648cc',
    desc: 'Air-cooled 648cc parallel twin delivers 47 bhp and 52 Nm — tuned for mid-range punch and that signature RE exhaust note.',
    img: '/twin-heart.webp',
    fallback: '/twin-heart.webp',
  },
  {
    title: 'Slipper Clutch',
    tag: '6-Speed',
    desc: 'Six-speed gearbox with assist-and-slipper clutch — confident downshifts and lighter lever feel on every ride.',
    img: '/slipper-clutch.webp',
    fallback: '/slipper-clutch.webp',
  },
  {
    title: 'Dual-Channel ABS',
    tag: 'Confidence',
    desc: 'Twin disc brakes front and rear with dual-channel ABS — controlled stopping power for city streets and open highways.',
    img: '/dual-channel-abs.jpeg',
    fallback: '/dual-channel-abs.jpeg',
  },
];

const SPECS = [
  { label: 'Engine', value: '648cc', sub: 'Parallel Twin' },
  { label: 'Power', value: '47 bhp', sub: '@ 7,250 rpm' },
  { label: 'Torque', value: '52 Nm', sub: '@ 5,250 rpm' },
  { label: 'Gearbox', value: '6-Speed', sub: 'Slipper Clutch' },
  { label: 'Fuel Tank', value: '12.5 L', sub: 'Range ~350 km' },
  { label: 'Top Speed', value: '161 km/h', sub: 'Electronically limited' },
  { label: 'Dry Weight', value: '198 kg', sub: 'Lightweight chassis' },
  { label: 'Braking', value: 'Dual Disc', sub: 'Dual-channel ABS' },
];

/* ─── Fallback image handler (single retry; avoids onError loops) ─── */
const handleImgError = (e, fallback) => {
  const img = e.target;
  if (img.dataset.errorFallback === '1') return;
  img.dataset.errorFallback = '1';

  let resolvedFallback;
  try {
    resolvedFallback = new URL(fallback, window.location.href).href;
  } catch {
    return;
  }
  if (img.src !== resolvedFallback) {
    img.src = fallback;
  }
};

const ExplorePage = () => {
  const location = useLocation();
  const pageRef = useRef(null);
  const heroImageRef = useRef(null);
  const specsRef = useRef(null);
  const accRef = useRef(null);
  const designRef = useRef(null);
  const heritageRef = useRef(null);
  const perfRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 0. Page Entry Animation
      gsap.fromTo(
        pageRef.current,
        { opacity: 0, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 1.1, ease: 'power2.out' }
      );

      // 1. Hero slow parallax dolly
      gsap.to(heroImageRef.current, {
        scale: 1.14,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-detail',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Hero Text Fade Out
      gsap.to('.hero-text', {
        y: -80,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-detail',
          start: 'top top',
          end: 'center top',
          scrub: true,
        },
      });

      // 2. Specifications stagger fade up
      const specCards = specsRef.current.querySelectorAll('.spec-card');
      gsap.fromTo(
        specCards,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.07,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: specsRef.current,
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // 3. Accessories scroll reveal with scale + fade
      const accCards = accRef.current.querySelectorAll('.acc-card');
      gsap.fromTo(
        accCards,
        { opacity: 0, y: 50, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: accRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // 4. Design section headline reveal
      gsap.fromTo(
        '.design-headline',
        { opacity: 0, x: -60 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: designRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Design parallax image
      gsap.to('.design-img', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: designRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      // 5. Performance section text pop
      gsap.fromTo(
        perfRef.current?.querySelectorAll('.perf-text') ?? [],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: perfRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // 6. GT 650 Heritage cards reveal
      const heritageCards = heritageRef.current?.querySelectorAll('.heritage-card') ?? [];
      gsap.fromTo(
        heritageCards,
        { opacity: 0, y: 48 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: heritageRef.current,
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, pageRef);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (location.hash) {
      const timer = setTimeout(() => {
        try {
          const element = document.querySelector(location.hash);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        } catch (err) {
          console.warn('Scroll to hash failed:', err);
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [location]);

  const navLinks = [
    { label: 'Specs', href: '#specs' },
    { label: 'Accessories', href: '#accessories' },
    { label: 'Heritage', href: '#heritage' },
    { label: 'Book Ride', href: '#book-test-ride' },
  ];

  return (
    <div ref={pageRef} className="opacity-0 bg-black text-white w-full overflow-x-hidden font-sans">

      <header className="fixed top-0 left-0 right-0 z-40 border-b border-white/5 bg-black/70 backdrop-blur-xl">
        <nav className="max-w-7xl mx-auto px-4 md:px-8 h-14 md:h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <span className="w-1 h-6 bg-red-600 group-hover:h-8 transition-all duration-300" />
            <span
              className="text-lg md:text-xl font-black tracking-tight"
              style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}
            >
              GT 650
            </span>
          </a>
          <ul className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[11px] tracking-[0.18em] uppercase text-gray-400 hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Link to="/customizer" className="text-[11px] tracking-[0.18em] uppercase text-gray-400 hover:text-white">
                Studio
              </Link>
            </li>
            <li>
              <Link to="/dashboard" className="text-[11px] tracking-[0.18em] uppercase text-gray-400 hover:text-white">
                Dashboard
              </Link>
            </li>
          </ul>
          <a
            href="#book-test-ride"
            className="text-[10px] md:text-[11px] tracking-[0.15em] uppercase font-bold px-4 py-2 md:px-5 md:py-2.5 rounded-full bg-red-700/90 hover:bg-red-600 text-white transition-all duration-300 shadow-[0_0_20px_rgba(190,15,15,0.25)]"
          >
            Test Ride
          </a>
        </nav>
      </header>

      {/* ── SECTION 1: HERO ── */}
      <section className="hero-detail relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            ref={heroImageRef}
            src="/gt650.jpeg"
            alt="Royal Enfield GT 650"
            className="w-full h-full object-cover object-[center_65%]"
            style={{ filter: 'brightness(0.78) contrast(1.08)' }}
            onError={(e) => handleImgError(e, 'https://i.pinimg.com/736x/73/fc/2f/73fc2fb59ccd247a0c6291faba9106c8.jpg')}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/20 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50 pointer-events-none" />
        </div>

        {/* Hero Text */}
        <div className="hero-text absolute inset-0 z-10 flex flex-col items-center justify-center text-center mt-20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-red-500" />
            <span className="text-red-500 text-xs tracking-[0.28em] uppercase font-semibold">Royal Enfield</span>
            <div className="w-8 h-[1px] bg-red-500" />
          </div>
          <h1
            className="text-6xl md:text-8xl font-black tracking-tight mb-3 leading-none"
            style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}
          >
            GT 650
          </h1>
          <p className="text-lg text-gray-300 font-light tracking-[0.15em] uppercase">
            Pure Motorcycling Tradition
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-50 animate-bounce">
          <span className="text-white text-[10px] tracking-widest uppercase">Scroll</span>
          <div className="w-[1px] h-7 bg-white" />
        </div>
      </section>

      {/* ── SECTION 2: SPECIFICATIONS ── */}
      <section id="specs" ref={specsRef} className="py-28 px-4 md:px-12 max-w-7xl mx-auto scroll-mt-8">
        <div className="text-center mb-16">
          <span className="text-red-500 text-xs tracking-[0.25em] uppercase font-semibold mb-3 block">Performance Numbers</span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight">
            Engineered to <span className="text-red-600">Perfection</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {SPECS.map((spec, i) => (
            <div
              key={i}
              className="spec-card group border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-800/60 hover:border-red-700/40 p-7 rounded-2xl flex flex-col items-center justify-center text-center transition-all duration-300 cursor-default"
            >
              <span className="text-gray-500 uppercase tracking-widest text-[10px] font-bold mb-2">{spec.label}</span>
              <span className="text-2xl md:text-3xl font-black text-white group-hover:text-red-400 transition-colors duration-300">{spec.value}</span>
              <span className="text-gray-600 text-xs mt-1">{spec.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── DIVIDER ── */}
      <div className="max-w-7xl mx-auto px-12">
        <div className="h-[1px] bg-gradient-to-r from-transparent via-zinc-700 to-transparent" />
      </div>

      {/* ── SECTION 3: ACCESSORIES ── */}
      <section id="accessories" ref={accRef} className="py-28 bg-zinc-950 px-4 md:px-12 scroll-mt-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <span className="text-red-500 text-xs tracking-[0.25em] uppercase font-semibold mb-3 block">Personalise</span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight">Make It <span className="text-red-600">Yours</span></h2>
          </div>

          <EnhancedAccessories variant="embedded" />
          <p className="mt-8 text-center">
            <Link to="/accessories" className="text-sm text-red-500 hover:text-red-400 uppercase tracking-widest font-semibold">
              Open full Accessories Hub →
            </Link>
          </p>
        </div>
      </section>

      {/* ── SECTION 4: DESIGN HIGHLIGHTS ── */}
      <section ref={designRef} className="py-32 px-4 md:px-12 max-w-screen-2xl mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Image with parallax */}
          <div className="h-[60vh] lg:h-[80vh] rounded-3xl overflow-hidden relative border border-zinc-800 shadow-2xl">
            <img
              src="https://i.pinimg.com/736x/c2/b6/1f/c2b61fa6931554825d7efdbed0cdf229.jpg"
              alt="GT 650 Engine and Frame Details"
              className="design-img absolute inset-0 w-full h-[125%] -top-[12%] object-cover"
              onError={(e) =>
                handleImgError(e, 'https://i.pinimg.com/736x/73/fc/2f/73fc2fb59ccd247a0c6291faba9106c8.jpg')
              }
            />
          </div>

          {/* Text */}
          <div className="design-headline flex flex-col space-y-8">
            <span className="text-red-500 text-xs tracking-[0.25em] uppercase font-semibold">Design Philosophy</span>
            <h2 className="text-4xl md:text-6xl font-black leading-tight">
              Unmistakable<br />
              <span className="text-red-600">Silhouette</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Every line of the GT 650 pays homage to the classic café racers of the 1960s. The sculpted fuel tank, rear-set footpegs, and clip-on handlebars pull you into an aggressive, aerodynamic tuck.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              The twin exhaust notes echo with a rich, throaty growl—the perfect symphony of the parallel twin. Form meets function in absolute cinematic perfection.
            </p>

            {/* Mini stat strip */}
            <div className="flex gap-8 pt-4 border-t border-zinc-800">
              {[{ n: '648cc', l: 'Engine' }, { n: '47 bhp', l: 'Power' }, { n: '52 Nm', l: 'Torque' }].map((s, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-white font-black text-xl">{s.n}</span>
                  <span className="text-gray-500 text-xs tracking-widest uppercase">{s.l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 5: PERFORMANCE ── */}
      <section
        ref={perfRef}
        className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <img
            src="https://i.pinimg.com/736x/f3/e3/80/f3e380d92842e6ca1ea096b4ce0844c1.jpg"
            alt="Royal Enfield GT 650 in Action"
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.45) contrast(1.15)' }}
            onError={(e) =>
              handleImgError(e, 'https://i.pinimg.com/736x/73/fc/2f/73fc2fb59ccd247a0c6291faba9106c8.jpg')
            }
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
        </div>

        <div className="relative z-10 text-center max-w-3xl px-4">
          <span className="perf-text text-red-500 text-xs tracking-[0.28em] uppercase font-semibold mb-4 block">The Experience</span>
          <h2 className="perf-text text-5xl md:text-7xl font-black uppercase tracking-widest mb-6 leading-tight">
            Unleash<br />Performance
          </h2>
          <p className="perf-text text-xl text-gray-300 font-light leading-relaxed">
            Dynamic agility wrapped in a classic chassis. The GT 650 drops into corners with clinical precision and powers out with unending torque.
          </p>
        </div>
      </section>

      {/* ── SECTION 6: GT 650 HERITAGE ── */}
      <section
        id="heritage"
        ref={heritageRef}
        className="py-28 md:py-36 px-4 md:px-12 bg-gradient-to-b from-black via-zinc-950 to-black scroll-mt-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 md:mb-20">
            <span className="text-red-500 text-xs tracking-[0.28em] uppercase font-semibold mb-3 block">
              The Continental Story
            </span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-4">
              Built for the <span className="text-red-600">GT 650</span>
            </h2>
            <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed">
              Every detail of the Continental GT 650 is engineered for riders who live for the open road —
              from the twin-pod clocks to the throaty parallel twin exhaust.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {GT650_HERITAGE.map((item, index) => (
              <article
                key={index}
                className="heritage-card group relative rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900/30 hover:border-red-800/40 transition-all duration-500 hover:shadow-[0_0_40px_rgba(190,15,15,0.12)]"
              >
                <div className="h-56 md:h-64 overflow-hidden relative">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => handleImgError(e, item.fallback)}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                  <span className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-red-400 text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full border border-red-900/40">
                    {item.tag}
                  </span>
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="text-xl md:text-2xl font-black mb-2 tracking-tight">{item.title}</h3>
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed">{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-16 md:mt-20 py-10 px-6 md:px-12 rounded-2xl border border-zinc-800/80 bg-zinc-900/20 text-center">
            <p className="text-gray-300 text-lg md:text-2xl font-light italic leading-relaxed max-w-3xl mx-auto">
              &ldquo;It&apos;s not about the destination. It&apos;s about the ride — and the GT 650 was built for every mile of it.&rdquo;
            </p>
            <p className="mt-4 text-red-500 text-xs tracking-[0.25em] uppercase font-semibold">Royal Enfield · Pure Motorcycling</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 7: FINAL CTA ── */}
      <section id="book-test-ride" className="py-36 bg-black border-t border-zinc-900 relative overflow-hidden scroll-mt-8">
        {/* Background glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[60vw] h-[60vw] rounded-full bg-red-900/10 blur-[100px]" />
        </div>

        <div className="relative max-w-4xl mx-auto text-center px-4">
          <span className="text-red-500 text-xs tracking-[0.28em] uppercase font-semibold mb-4 block">Get Behind the Bars</span>
          <h2 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            Ready to <span className="text-red-600">Ride?</span>
          </h2>
          <p className="text-gray-400 text-lg mb-12 max-w-xl mx-auto font-light">
            Experience the GT 650 at your nearest Royal Enfield dealer. Book a test ride and feel the legend.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://www.royalenfield.com/in/en/motorcycles/continental-gt/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-12 py-5 bg-red-700 text-white text-base font-bold tracking-widest uppercase rounded-full hover:bg-red-600 transition-all duration-300 shadow-[0_0_30px_rgba(190,15,15,0.4)] hover:shadow-[0_0_50px_rgba(190,15,15,0.65)] transform hover:-translate-y-1"
              id="book-test-ride-btn"
            >
              Book Test Ride
            </a>
            <a
              href="https://www.royalenfield.com/in/en/locate-us/dealers/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-12 py-5 border border-zinc-700 text-white text-base font-bold tracking-widest uppercase rounded-full hover:border-white hover:bg-white/5 transition-all duration-300 transform hover:-translate-y-1"
              id="find-dealer-btn"
            >
              Find Dealer
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ExplorePage;
