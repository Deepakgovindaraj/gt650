import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBuilds } from '../context/BuildsContext';
import { useAuth } from '../context/AuthContext';
import Footer from '../components/Footer';

// Accessory pricing definitions
const PRICING = {
  exhaust: {
    stock: { name: 'RE Twin-Silencer Stock', price: 0 },
    'slip-on': { name: 'Red Rooster Performance Slip-On', price: 18500 },
    'full-system': { name: 'AEW Upswept Full Performance System', price: 32000 },
  },
  seat: {
    stock: { name: 'Standard Café Seat', price: 0 },
    touring: { name: 'Signature Brown Ribbed Touring Seat', price: 3500 },
    café: { name: 'Single Cowl Café Racer Seat', price: 4800 },
  },
  wheels: {
    spoked: { name: 'Classic Aluminum Spoked Wheels', price: 0 },
    alloy: { name: 'Genuine RE Tubeless Alloy Wheels', price: 12000 },
    'black-spoked': { name: 'Custom Powder-Coated Black Spokes', price: 6500 },
  },
};

const EXHAUST_OPTS = ['stock', 'slip-on', 'full-system'];
const SEAT_OPTS = ['stock', 'touring', 'café'];
const WHEEL_OPTS = ['spoked', 'alloy', 'black-spoked'];

// Preset beautiful tank colors for quick selection
const TANK_PRESETS = [
  { name: 'British Racing Green', hex: '#064e3b' },
  { name: 'Apex Grey', hex: '#4b5563' },
  { name: 'Mr. Clean Chrome', hex: '#d1d5db' },
  { name: 'Rocker Red', hex: '#be0f0f' },
  { name: 'Slipstream Blue', hex: '#1e3a8a' },
  { name: 'Stealth Black', hex: '#111111' },
];

const ACCENT_PRESETS = [
  { name: 'GT Racing Red', hex: '#be0f0f' },
  { name: 'Monza Gold', hex: '#eab308' },
  { name: 'Chrome Silver', hex: '#e4e4e7' },
  { name: 'Ice White', hex: '#ffffff' },
];

// Interactive blueprint vector preview of the GT 650
const BlueprintPreview = ({ build, ignition, smokeActive }) => {
  const isAlloy = build.wheels === 'alloy';
  const isBlackSpoked = build.wheels === 'black-spoked';
  const spokeColor = isBlackSpoked ? '#18181b' : '#52525b';

  return (
    <svg viewBox="0 0 800 400" className="w-full h-full text-white select-none transition-all duration-300">
      <defs>
        {/* Headlight beam gradient */}
        <linearGradient id="headlight-beam" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#eab308" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#eab308" stopOpacity="0" />
        </linearGradient>
        {/* Metal mechanicals gradient */}
        <linearGradient id="metal-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#52525b" />
          <stop offset="100%" stopColor="#09090b" />
        </linearGradient>
        {/* Custom Tank Gradient */}
        <linearGradient id="tank-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={build.color} />
          <stop offset="100%" stopColor="#09090b" />
        </linearGradient>
        {/* Accent Glow Filter */}
        <filter id="accent-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        {/* Light Glow Filter */}
        <filter id="light-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Grid Pattern */}
      <g stroke="#ffffff" strokeOpacity="0.02" strokeWidth="1">
        {Array.from({ length: 16 }).map((_, i) => (
          <line key={`x-${i}`} x1={i * 50} y1="0" x2={i * 50} y2="400" />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`y-${i}`} x1="0" y1={i * 50} x2="800" y2={i * 50} />
        ))}
      </g>

      {/* Underglow Neon Shadow */}
      <ellipse
        cx="400"
        cy="360"
        rx="260"
        ry="12"
        fill={build.accent}
        fillOpacity={ignition ? "0.35" : "0.15"}
        filter="url(#accent-glow)"
        className="transition-all duration-700"
      />

      {/* Headlight beam */}
      {ignition && (
        <polygon
          points="565,155 800,100 800,280 565,165"
          fill="url(#headlight-beam)"
          className="animate-pulse"
        />
      )}

      {/* FRAME & FORK */}
      <path
        d="M 230,220 L 350,180 L 530,175 L 560,160 M 350,180 L 370,270 M 230,220 L 230,280 M 230,280 L 380,310 L 510,270"
        fill="none"
        stroke="#27272a"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <line x1="520" y1="130" x2="620" y2="280" stroke="#3f3f46" strokeWidth="7" strokeLinecap="round" />
      <line x1="520" y1="130" x2="620" y2="280" stroke="#a1a1aa" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M 495,130 L 520,130 L 515,145" fill="none" stroke="#09090b" strokeWidth="5" strokeLinecap="round" />
      <circle cx="520" cy="130" r="5" fill="#09090b" />
      <line x1="360" y1="280" x2="180" y2="280" stroke="#18181b" strokeWidth="9" strokeLinecap="round" />
      <line x1="225" y1="210" x2="210" y2="280" stroke={build.accent} strokeWidth="5" strokeLinecap="round" />
      <path d="M 222,220 L 212,270" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="3 2" />

      {/* REAR WHEEL */}
      <circle cx="180" cy="280" r="70" fill="none" stroke="#09090b" strokeWidth="17" />
      <circle cx="180" cy="280" r="61" fill="none" stroke="#18181b" strokeWidth="1.5" />
      <circle cx="180" cy="280" r="16" fill="url(#metal-grad)" stroke="#27272a" strokeWidth="2" />
      {isAlloy ? (
        <g stroke="#71717a" strokeWidth="6" strokeLinecap="round">
          <line x1="180" y1="280" x2="180" y2="220" />
          <line x1="180" y1="280" x2="180" y2="340" />
          <line x1="180" y1="280" x2="128" y2="250" />
          <line x1="180" y1="280" x2="232" y2="310" />
          <line x1="180" y1="280" x2="128" y2="310" />
          <line x1="180" y1="280" x2="232" y2="250" />
        </g>
      ) : (
        <g stroke={spokeColor} strokeWidth="1.5" opacity="0.8">
          {Array.from({ length: 18 }).map((_, i) => {
            const angle = (i * 20 * Math.PI) / 180;
            return (
              <line
                key={`r-spoke-${i}`}
                x1="180"
                y1="280"
                x2={180 + 60 * Math.cos(angle)}
                y2={280 + 60 * Math.sin(angle)}
              />
            );
          })}
        </g>
      )}

      {/* FRONT WHEEL */}
      <circle cx="620" cy="280" r="70" fill="none" stroke="#09090b" strokeWidth="17" />
      <circle cx="620" cy="280" r="61" fill="none" stroke="#18181b" strokeWidth="1.5" />
      <circle cx="620" cy="280" r="16" fill="url(#metal-grad)" stroke="#27272a" strokeWidth="2" />
      {isAlloy ? (
        <g stroke="#71717a" strokeWidth="6" strokeLinecap="round">
          <line x1="620" y1="280" x2="620" y2="220" />
          <line x1="620" y1="280" x2="620" y2="340" />
          <line x1="620" y1="280" x2="568" y2="250" />
          <line x1="620" y1="280" x2="672" y2="310" />
          <line x1="620" y1="280" x2="568" y2="310" />
          <line x1="620" y1="280" x2="672" y2="250" />
        </g>
      ) : (
        <g stroke={spokeColor} strokeWidth="1.5" opacity="0.8">
          {Array.from({ length: 18 }).map((_, i) => {
            const angle = (i * 20 * Math.PI) / 180;
            return (
              <line
                key={`f-spoke-${i}`}
                x1="620"
                y1="280"
                x2={620 + 60 * Math.cos(angle)}
                y2={280 + 60 * Math.sin(angle)}
              />
            );
          })}
        </g>
      )}

      {/* ENGINE */}
      <rect x="340" y="220" width="80" height="70" rx="10" fill="url(#metal-grad)" stroke="#27272a" strokeWidth="2.5" />
      <line x1="335" y1="235" x2="425" y2="235" stroke="#18181b" strokeWidth="3" />
      <line x1="335" y1="245" x2="425" y2="245" stroke="#18181b" strokeWidth="3" />
      <line x1="335" y1="255" x2="425" y2="255" stroke="#18181b" strokeWidth="3" />
      <line x1="335" y1="265" x2="425" y2="265" stroke="#18181b" strokeWidth="3" />
      <circle cx="380" cy="270" r="22" fill="#27272a" stroke="#52525b" strokeWidth="2" />
      <circle cx="380" cy="270" r="8" fill="#09090b" />

      {/* FUEL TANK */}
      <path
        d="M 335,182 C 345,150 420,135 480,140 C 510,145 520,165 520,175 C 520,185 500,195 470,195 L 350,195 Z"
        fill="url(#tank-grad)"
        stroke="#18181b"
        strokeWidth="3"
      />
      <path
        d="M 370,190 C 400,165 470,155 500,170"
        fill="none"
        stroke={build.accent}
        strokeWidth="4.5"
        strokeLinecap="round"
        filter="url(#accent-glow)"
      />
      <circle cx="490" cy="148" r="4" fill="#52525b" />

      {/* SEATS */}
      {build.seat === 'stock' && (
        <path
          d="M 220,205 C 230,190 270,182 345,182 L 350,195 L 230,208 Z"
          fill="#18181b"
          stroke="#09090b"
          strokeWidth="2.5"
        />
      )}
      {build.seat === 'touring' && (
        <g>
          <path
            d="M 220,205 C 230,188 270,180 345,182 L 350,195 L 230,208 Z"
            fill="#3f2314"
            stroke="#27140a"
            strokeWidth="2.5"
          />
          <line x1="250" y1="198" x2="252" y2="206" stroke="#27140a" strokeWidth="2" />
          <line x1="270" y1="194" x2="272" y2="204" stroke="#27140a" strokeWidth="2" />
          <line x1="290" y1="190" x2="292" y2="201" stroke="#27140a" strokeWidth="2" />
          <line x1="310" y1="187" x2="312" y2="198" stroke="#27140a" strokeWidth="2" />
        </g>
      )}
      {build.seat === 'café' && (
        <g>
          <path
            d="M 260,200 C 275,185 305,182 345,182 L 350,195 L 265,204 Z"
            fill="#1c1c1e"
            stroke="#09090b"
            strokeWidth="2.5"
          />
          <path
            d="M 220,205 C 225,188 250,185 265,200 L 265,205 L 222,208 Z"
            fill="url(#tank-grad)"
            stroke="#18181b"
            strokeWidth="2.5"
          />
          <path d="M 228,198 Q 245,190 260,198" fill="none" stroke={build.accent} strokeWidth="3" />
        </g>
      )}

      {/* EXHAUSTS */}
      {build.exhaust === 'stock' && (
        <g>
          <path
            d="M 390,285 L 430,320 L 510,320 L 520,315 L 390,280"
            fill="#3f3f46"
            opacity="0.1"
          />
          <path
            d="M 370,278 L 385,325 L 530,325 C 550,325 580,310 600,295 L 600,280 C 580,290 550,305 530,305 L 385,305 Z"
            fill="#d4d4d8"
            stroke="#a1a1aa"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M 430,312 L 520,312" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
      {build.exhaust === 'slip-on' && (
        <g>
          <path
            d="M 370,278 L 385,325 L 460,325 L 540,300 L 540,285 L 460,310 L 385,305 Z"
            fill="#18181b"
            stroke="#27272a"
            strokeWidth="2"
          />
          <path d="M 536,286 L 540,285 L 540,300 L 536,298 Z" fill={build.accent} />
        </g>
      )}
      {build.exhaust === 'full-system' && (
        <g>
          <path
            d="M 370,278 L 385,325 L 450,325 Q 520,325 560,275 L 575,255 L 590,265 L 570,285 C 530,335 450,335 385,305 Z"
            fill="#71717a"
            stroke="#52525b"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M 440,325 L 441,332" stroke="#78350f" strokeWidth="2" />
          <path d="M 480,323 L 482,329" stroke="#78350f" strokeWidth="2" />
          <path d="M 520,305 L 524,310" stroke="#78350f" strokeWidth="2" />
        </g>
      )}

      {/* EXHAUST SMOKE RINGS */}
      {ignition && smokeActive && (
        <g opacity="0.65">
          <circle cx="610" cy="275" r="8" fill="#52525b" fillOpacity="0.25">
            <animate attributeName="cx" values="610;680;750" dur="1.4s" repeatCount="indefinite" />
            <animate attributeName="cy" values="275;260;235" dur="1.4s" repeatCount="indefinite" />
            <animate attributeName="r" values="8;18;32" dur="1.4s" repeatCount="indefinite" />
            <animate attributeName="fillOpacity" values="0.25;0.1;0" dur="1.4s" repeatCount="indefinite" />
          </circle>
          <circle cx="610" cy="275" r="6" fill="#71717a" fillOpacity="0.3">
            <animate attributeName="cx" values="610;660;720" dur="1.1s" repeatCount="indefinite" begin="0.3s" />
            <animate attributeName="cy" values="275;263;245" dur="1.1s" repeatCount="indefinite" begin="0.3s" />
            <animate attributeName="r" values="6;14;24" dur="1.1s" repeatCount="indefinite" begin="0.3s" />
            <animate attributeName="fillOpacity" values="0.3;0.12;0" dur="1.1s" repeatCount="indefinite" begin="0.3s" />
          </circle>
        </g>
      )}

      {/* FRONT LIGHT */}
      <path d="M 550,150 A 12,12 0 0,1 550,174 Z" fill="#27272a" stroke="#18181b" strokeWidth="2" />
      <ellipse
        cx="550"
        cy="162"
        rx="2"
        ry="8"
        fill={ignition ? '#fef08a' : '#a1a1aa'}
        filter={ignition ? 'url(#light-glow)' : ''}
      />
      {/* REAR RED LIGHT */}
      <rect x="210" y="208" width="6" height="12" fill={ignition ? '#ef4444' : '#7f1d1d'} filter={ignition ? 'url(#light-glow)' : ''} />
    </svg>
  );
};

export default function CustomizerPage() {
  const { currentBuild, setCurrentBuild, saveBuild, savedBuilds, deleteBuild } = useBuilds();
  const { user } = useAuth();
  const [name, setName] = useState('My GT 650 Build');
  
  // Customizer visual simulation states
  const [ignition, setIgnition] = useState(false);
  const [smokeActive, setSmokeActive] = useState(false);
  const [invoiceModalOpen, setInvoiceModalOpen] = useState(false);

  // Trigger exhaust smoke pulses if ignition is switched on
  useEffect(() => {
    let timer;
    if (ignition) {
      setSmokeActive(true);
      timer = setInterval(() => {
        setSmokeActive((prev) => !prev);
      }, 700);
    } else {
      setSmokeActive(false);
    }
    return () => clearInterval(timer);
  }, [ignition]);

  // Calculate pricing dynamics
  const BASE_PRICE = 319000;
  const exhaustCost = PRICING.exhaust[currentBuild.exhaust]?.price || 0;
  const seatCost = PRICING.seat[currentBuild.seat]?.price || 0;
  const wheelsCost = PRICING.wheels[currentBuild.wheels]?.price || 0;
  
  // Paint custom cost (apply fee if custom hex code is selected outside presets)
  const isCustomColor = !TANK_PRESETS.some((p) => p.hex.toLowerCase() === currentBuild.color.toLowerCase());
  const paintCost = isCustomColor ? 8500 : 0;
  
  const SUB_TOTAL = BASE_PRICE + exhaustCost + seatCost + wheelsCost + paintCost;
  const GST_TAX = Math.round(SUB_TOTAL * 0.18);
  const GRAND_TOTAL = SUB_TOTAL + GST_TAX;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-black py-12 px-4 md:px-12 print:bg-white print:text-black print:p-0">
      <div className="max-w-6xl mx-auto print:max-w-none">
        <div className="print:hidden">
          <span className="text-red-500 text-xs tracking-[0.25em] uppercase font-semibold mb-3 block">
            Customization Studio
          </span>
          <h1 className="text-4xl md:text-5xl font-black mb-10">
            Build Your <span className="text-red-600">GT 650</span>
          </h1>
        </div>

        {/* Studio Layout */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 print:block">
          
          {/* Live Preview Console */}
          <div className="lg:col-span-7 space-y-6 print:hidden">
            <div className="relative rounded-3xl border border-zinc-800/80 bg-zinc-950 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] h-[320px] sm:h-[400px] flex items-center justify-center p-4">
              
              {/* Pulsing dashboard status */}
              <div className="absolute top-6 left-6 flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${ignition ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
                <span className="text-[10px] tracking-widest uppercase font-bold text-gray-400">
                  {ignition ? 'Engine Ignited' : 'Ignition Off'}
                </span>
              </div>

              {/* Graphic Blueprint Spec Display */}
              <div className="absolute top-6 right-6 flex flex-col items-end">
                <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-semibold">Tachometer</span>
                <span className="font-bebas text-lg tracking-wider text-white">
                  {ignition ? '1,100 RPM' : '0 RPM'}
                </span>
              </div>

              {/* Holographic blueprint bike drawing */}
              <div className={`w-full h-full max-w-[550px] flex items-center justify-center transition-transform duration-500 ${ignition ? 'scale-[1.01]' : 'scale-100'}`}>
                <BlueprintPreview build={currentBuild} ignition={ignition} smokeActive={smokeActive} />
              </div>

              {/* Bottom detail tags */}
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-baseline">
                <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">
                  GT 650 Custom Chassis V1.9
                </p>
                <div className="flex gap-2 text-[10px] uppercase font-bold text-zinc-400">
                  <span>{currentBuild.wheels}</span>
                  <span className="text-zinc-600">·</span>
                  <span>{currentBuild.exhaust}</span>
                </div>
              </div>
            </div>

            {/* Simulated Live Instrument Controls */}
            <div className="glass-card border border-zinc-800 p-5 rounded-2xl flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">Engine Simulation</p>
                <p className="text-[10px] text-gray-400 mt-0.5">Toggle the ignition key to start the twin cylinder engine & active exhaust smoke.</p>
              </div>
              <button
                type="button"
                onClick={() => setIgnition(!ignition)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md shrink-0 flex items-center gap-2 ${
                  ignition
                    ? 'bg-amber-500 text-black hover:bg-amber-400 shadow-amber-500/20'
                    : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700 hover:text-white border border-zinc-700'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                </svg>
                {ignition ? 'Key Off' : 'Ignition On'}
              </button>
            </div>
          </div>

          {/* Configuration Panel */}
          <div className="lg:col-span-5 space-y-6 print:hidden">
            
            {/* Color Selectors */}
            <div className="glass-card p-6 rounded-2xl border border-zinc-800 space-y-5">
              <div>
                <h3 className="text-xs uppercase tracking-widest text-zinc-400 font-bold mb-3">1. Tank Colour</h3>
                <div className="grid grid-cols-6 gap-2">
                  {TANK_PRESETS.map((preset) => (
                    <button
                      key={preset.hex}
                      type="button"
                      onClick={() => setCurrentBuild({ ...currentBuild, color: preset.hex })}
                      className={`h-9 rounded-lg border transition-all ${
                        currentBuild.color.toLowerCase() === preset.hex.toLowerCase()
                          ? 'border-white scale-110 shadow-lg'
                          : 'border-white/10 opacity-70 hover:opacity-100 hover:scale-105'
                      }`}
                      style={{ backgroundColor: preset.hex }}
                      title={preset.name}
                    />
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <span className="text-[10px] text-gray-500">Or use custom color picker:</span>
                  <input
                    type="color"
                    value={currentBuild.color}
                    onChange={(e) => setCurrentBuild({ ...currentBuild, color: e.target.value })}
                    className="w-10 h-7 rounded border border-zinc-700 bg-transparent cursor-pointer"
                  />
                </div>
              </div>

              <div className="border-t border-zinc-800/80 pt-4">
                <h3 className="text-xs uppercase tracking-widest text-zinc-400 font-bold mb-3">2. Stripe / Accent Highlights</h3>
                <div className="grid grid-cols-4 gap-2">
                  {ACCENT_PRESETS.map((preset) => (
                    <button
                      key={preset.hex}
                      type="button"
                      onClick={() => setCurrentBuild({ ...currentBuild, accent: preset.hex })}
                      className={`py-2 rounded-lg border text-[10px] font-bold uppercase transition-all ${
                        currentBuild.accent.toLowerCase() === preset.hex.toLowerCase()
                          ? 'border-white bg-zinc-800 text-white'
                          : 'border-white/5 bg-zinc-950/40 text-gray-500 hover:text-gray-300'
                      }`}
                      style={{ borderLeft: `4px solid ${preset.hex}` }}
                    >
                      {preset.name.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Mechanical Options Selection */}
            <div className="glass-card p-6 rounded-2xl border border-zinc-800 space-y-5">
              {[
                ['3. Performance Exhaust', 'exhaust', EXHAUST_OPTS, 'exhaust'],
                ['4. Café Seat Setup', 'seat', SEAT_OPTS, 'seat'],
                ['5. Wheel Dynamics', 'wheels', WHEEL_OPTS, 'wheels'],
              ].map(([label, key, opts, pricingKey]) => (
                <div key={key} className="space-y-2">
                  <label className="block">
                    <span className="text-xs uppercase tracking-widest text-zinc-400 font-bold mb-2 block">{label}</span>
                    <select
                      value={currentBuild[key]}
                      onChange={(e) => setCurrentBuild({ ...currentBuild, [key]: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-sm focus:outline-none focus:border-red-700/50"
                    >
                      {opts.map((o) => {
                        const info = PRICING[pricingKey][o];
                        const displayPrice = info.price > 0 ? ` (+₹${info.price.toLocaleString('en-IN')})` : ' (Stock)';
                        return (
                          <option key={o} value={o}>
                            {o.toUpperCase()} — {info.name}{displayPrice}
                          </option>
                        );
                      })}
                    </select>
                  </label>
                </div>
              ))}
            </div>

            {/* Build Save Actions */}
            <div className="glass-card p-6 rounded-2xl border border-zinc-800 space-y-4">
              <div className="flex gap-3">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-sm focus:outline-none focus:border-zinc-700"
                  placeholder="Build name"
                />
                <button
                  type="button"
                  onClick={() => saveBuild(name)}
                  className="px-6 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 font-bold text-xs uppercase tracking-wider border border-zinc-700 transition-colors"
                >
                  Save Spec
                </button>
              </div>

              <div className="border-t border-zinc-800/80 pt-4 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-semibold block">Total Estimated Cost</span>
                  <span className="text-xl font-black text-red-500">₹{GRAND_TOTAL.toLocaleString('en-IN')}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setInvoiceModalOpen(true)}
                  className="px-6 py-3.5 rounded-xl bg-red-700 hover:bg-red-600 text-white font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(190,15,15,0.25)] transition-all transform hover:-translate-y-0.5"
                >
                  Generate Invoice
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Saved Builds Section */}
        {savedBuilds.length > 0 && (
          <div className="mt-16 print:hidden">
            <h2 className="text-xl font-black mb-5 flex items-center gap-2">
              <span className="w-1 h-5 bg-red-600" />
              Saved Custom Builds
            </h2>
            <ul className="grid sm:grid-cols-2 gap-4">
              {savedBuilds.map((b) => (
                <li
                  key={b.id}
                  className="p-4 rounded-2xl border border-zinc-800 bg-zinc-900/20 flex justify-between items-center hover:border-zinc-700/60 transition-all"
                >
                  <div>
                    <p className="font-bold text-sm">{b.name}</p>
                    <div className="flex gap-2 mt-1 text-[10px] text-zinc-500">
                      <span>Exhaust: {b.config.exhaust}</span>
                      <span>·</span>
                      <span>Seat: {b.config.seat}</span>
                      <span>·</span>
                      <span>Wheels: {b.config.wheels}</span>
                    </div>
                    <p className="text-[9px] text-zinc-600 mt-1">Saved: {new Date(b.savedAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setCurrentBuild({ ...b.config })}
                      className="text-xs font-semibold text-red-500 hover:text-red-400"
                    >
                      Load
                    </button>
                    <span className="text-zinc-800">|</span>
                    <button
                      type="button"
                      onClick={() => deleteBuild(b.id)}
                      className="text-xs text-zinc-600 hover:text-zinc-400"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="print:hidden">
        <Footer />
      </div>

      {/* Invoice Modal Overlay */}
      <AnimatePresence>
        {invoiceModalOpen && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 overflow-y-auto bg-black/85 backdrop-blur-md print:absolute print:inset-0 print:bg-white print:p-0 print:block">
            
            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-[0_0_60px_rgba(0,0,0,0.85)] flex flex-col print:border-none print:shadow-none print:bg-white print:text-black print:p-0 print:w-full print:max-w-none"
            >
              
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setInvoiceModalOpen(false)}
                className="absolute top-6 right-6 text-gray-500 hover:text-white p-1.5 hover:bg-zinc-900 rounded-xl transition-all print:hidden"
                aria-label="Close invoice"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Print-Only Header Logo */}
              <div className="hidden print:flex items-center justify-between pb-8 border-b-2 border-black mb-8">
                <div>
                  <h1 className="text-3xl font-black tracking-widest uppercase" style={{ fontFamily: "'Bebas Neue', Impact, sans-serif" }}>
                    ROYAL ENFIELD
                  </h1>
                  <p className="text-[10px] tracking-[0.2em] text-gray-500 uppercase font-bold">Custom Build Studio · Invoice</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold">Royal Enfield Motors Ltd.</p>
                  <p className="text-[10px] text-gray-500">Chennai, Tamil Nadu, India</p>
                </div>
              </div>

              {/* Invoice Content */}
              <div className="space-y-6">
                
                {/* Header info */}
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h2 className="text-xs uppercase tracking-widest text-red-500 font-black print:text-black">
                      Royal Enfield Custom Studio
                    </h2>
                    <h3 className="text-xl sm:text-2xl font-black mt-1 text-white print:text-black">
                      Proforma Invoice
                    </h3>
                  </div>
                  <div className="text-right text-[10px] text-zinc-500 print:text-black">
                    <p className="font-bold text-white print:text-black">Invoice #: RE-GT-{Math.floor(100000 + Math.random() * 900000)}</p>
                    <p className="mt-0.5">Date: {new Date().toLocaleDateString('en-IN')}</p>
                    <p>Status: Ready to Order</p>
                  </div>
                </div>

                {/* Bill To */}
                <div className="grid sm:grid-cols-2 gap-4 bg-zinc-900/40 p-4 rounded-2xl border border-zinc-800 print:border-black print:bg-transparent print:p-2">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-zinc-500 block">Billed To:</span>
                    <p className="text-sm font-bold text-white print:text-black mt-0.5">
                      {user ? user.name : 'GT 650 Enthusiast'}
                    </p>
                    <p className="text-[10px] text-zinc-400 print:text-black mt-0.5">Custom Bike Commission</p>
                  </div>
                  <div className="sm:text-right">
                    <span className="text-[9px] uppercase tracking-wider text-zinc-500 block">Vehicle Specification:</span>
                    <p className="text-sm font-bold text-white print:text-black mt-0.5">Continental GT 650 Dual</p>
                    <p className="text-[10px] text-zinc-400 print:text-black mt-0.5">648cc Parallel Twin Engine</p>
                  </div>
                </div>

                {/* Items Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-zinc-800 text-[10px] text-zinc-500 uppercase tracking-widest font-bold print:border-black print:text-black">
                        <th className="py-2.5">Component</th>
                        <th className="py-2.5">Description</th>
                        <th className="py-2.5 text-right">Price</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900 text-xs text-zinc-300 print:divide-y print:divide-zinc-200 print:text-black">
                      
                      {/* Base price */}
                      <tr>
                        <td className="py-3 font-semibold text-white print:text-black">Continental GT 650</td>
                        <td className="py-3 text-zinc-500 print:text-black">Base Twin Motorcycle (Spoke, Chrome Dual Exhaust)</td>
                        <td className="py-3 text-right text-white print:text-black">₹{BASE_PRICE.toLocaleString('en-IN')}</td>
                      </tr>

                      {/* Exhaust */}
                      <tr>
                        <td className="py-3 font-semibold text-white print:text-black">Exhaust Option</td>
                        <td className="py-3 text-zinc-500 print:text-black">{PRICING.exhaust[currentBuild.exhaust].name}</td>
                        <td className="py-3 text-right text-white print:text-black">
                          {exhaustCost > 0 ? `₹${exhaustCost.toLocaleString('en-IN')}` : '—'}
                        </td>
                      </tr>

                      {/* Seat */}
                      <tr>
                        <td className="py-3 font-semibold text-white print:text-black">Seat Accessory</td>
                        <td className="py-3 text-zinc-500 print:text-black">{PRICING.seat[currentBuild.seat].name}</td>
                        <td className="py-3 text-right text-white print:text-black">
                          {seatCost > 0 ? `₹${seatCost.toLocaleString('en-IN')}` : '—'}
                        </td>
                      </tr>

                      {/* Wheels */}
                      <tr>
                        <td className="py-3 font-semibold text-white print:text-black">Wheel Dynamics</td>
                        <td className="py-3 text-zinc-500 print:text-black">{PRICING.wheels[currentBuild.wheels].name}</td>
                        <td className="py-3 text-right text-white print:text-black">
                          {wheelsCost > 0 ? `₹${wheelsCost.toLocaleString('en-IN')}` : '—'}
                        </td>
                      </tr>

                      {/* Paint */}
                      {paintCost > 0 && (
                        <tr>
                          <td className="py-3 font-semibold text-white print:text-black">Paint Customization</td>
                          <td className="py-3 text-zinc-500 print:text-black">Bespoke Tank Painting & Lacquer Sealant</td>
                          <td className="py-3 text-right text-white print:text-black">₹{paintCost.toLocaleString('en-IN')}</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Subtotals & Taxes */}
                <div className="border-t border-zinc-800/80 pt-4 flex flex-col items-end space-y-2 print:border-black print:text-black">
                  <div className="flex justify-between w-64 text-xs text-zinc-400 print:text-black">
                    <span>Subtotal:</span>
                    <span className="font-semibold text-white print:text-black">₹{SUB_TOTAL.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between w-64 text-xs text-zinc-400 print:text-black">
                    <span>GST (18% standard India):</span>
                    <span className="font-semibold text-white print:text-black">₹{GST_TAX.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between w-64 text-sm pt-2 border-t border-zinc-800 w-64 justify-between font-black text-white print:border-black print:text-black">
                    <span className="text-red-500 print:text-black uppercase tracking-wider text-xs">Estimated Total:</span>
                    <span className="text-lg text-white print:text-black">₹{GRAND_TOTAL.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Print-Only Note */}
                <div className="hidden print:block pt-16 text-center text-[9px] text-zinc-500">
                  <p className="font-bold">Important Information:</p>
                  <p className="mt-0.5">This invoice represents an estimate of custom modifications compiled at the Royal Enfield Custom Build Studio. Real prices, dealership charges, and local registration fees/road taxes may vary upon final vehicle order at your authorized Royal Enfield Dealer.</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex gap-3 print:hidden">
                <button
                  type="button"
                  onClick={() => setInvoiceModalOpen(false)}
                  className="flex-1 py-3.5 rounded-xl border border-zinc-800 text-xs font-bold text-gray-400 uppercase tracking-widest hover:bg-zinc-900 transition-all hover:text-white"
                >
                  Modify Configuration
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="flex-1 py-3.5 rounded-xl bg-red-700 hover:bg-red-600 text-white font-bold text-xs uppercase tracking-widest transition-all shadow-md shrink-0 flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                  Print Specification Sheet
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
