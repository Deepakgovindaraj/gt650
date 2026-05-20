import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const FOOTER_LINKS = {
  explore: [
    { label: 'Specifications', href: '#specs' },
    { label: 'Accessories', href: '#accessories' },
    { label: 'Heritage', href: '#heritage' },
    { label: 'Book Test Ride', href: '#book-test-ride' },
  ],
  support: [
    { label: 'Find a Dealer', href: 'https://www.royalenfield.com/in/en/locate-us/dealers/' },
    { label: 'Service & Care', href: 'https://www.royalenfield.com/in/en/support/' },
    { label: "Owner's Manual", href: 'https://www.royalenfield.com' },
    { label: 'Contact', href: 'https://www.royalenfield.com/in/en/forms/contact-us/' },
  ],
};

const Footer = () => {
  const { pathname } = useLocation();
  const isExplorePage = pathname === '/' || pathname === '/explore';
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-zinc-950 border-t border-zinc-800/80">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600/60 to-transparent" />

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[80vw] h-48 bg-red-900/8 blur-[80px] rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 pb-14 border-b border-zinc-800/60">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-1 h-10 bg-red-600" />
              <div>
                <p className="text-[10px] tracking-[0.3em] uppercase text-red-500 font-semibold">Royal Enfield</p>
                <p
                  className="text-3xl font-black tracking-tight"
                  style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}
                >
                  GT 650
                </p>
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
              The Continental GT 650 — a modern café racer built on six decades of pure motorcycling tradition.
              648cc parallel twin. Slipper clutch. Timeless silhouette.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs tracking-[0.2em] uppercase text-gray-400 font-semibold mb-5">Explore</h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.explore.map((link) => (
                <li key={link.label}>
                  {isExplorePage ? (
                    <a
                      href={link.href}
                      className="text-sm text-gray-500 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      to={`/explore${link.href}`}
                      className="text-sm text-gray-500 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs tracking-[0.2em] uppercase text-gray-400 font-semibold mb-5">Support</h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.support.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-500 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-8">
          <p className="text-gray-600 text-xs tracking-wide">
            © {year} Royal Enfield GT 650 Experience. Fan showcase — not an official Royal Enfield site.
          </p>
          <p className="text-xs text-gray-600 tracking-widest uppercase">648cc · 47 bhp · 52 Nm</p>
        </div>
      </div>

      <div className="relative border-t border-zinc-800/60 bg-black">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="text-sm font-black tracking-[0.2em] uppercase text-zinc-500"
            style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}
          >
            Continental GT 650
          </p>
          {isExplorePage ? (
            <a
              href="#book-test-ride"
              className="text-[11px] tracking-[0.2em] uppercase font-semibold text-red-500 hover:text-red-400 transition-colors flex items-center gap-2"
            >
              Book a test ride
              <span aria-hidden>→</span>
            </a>
          ) : (
            <Link
              to="/explore#book-test-ride"
              className="text-[11px] tracking-[0.2em] uppercase font-semibold text-red-500 hover:text-red-400 transition-colors flex items-center gap-2"
            >
              Book a test ride
              <span aria-hidden>→</span>
            </Link>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
