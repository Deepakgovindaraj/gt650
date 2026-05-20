import React, { useState } from 'react';
import {
  MapPin,
  CloudSun,
  Fuel,
  Compass,
  Download,
  Utensils,
  Wrench,
  AlertCircle
} from 'lucide-react';
import { loadJSON, saveJSON } from '../utils/storage';
import Footer from '../components/Footer';

const STORAGE = 'gt650_tour_plans';

// Pre-seeded premier Indian café-racer touring trails
const PRESET_TRAILS = [
  {
    id: 't1',
    name: 'Western Ghats Ridge Run',
    from: 'Mumbai',
    to: 'Goa',
    distance: 580,
    checkpoints: [
      { name: 'Mumbai Garage', type: 'start', weather: '29°C · Sunny', advice: 'Mesh armor jacket', lat: '19.07', lon: '72.87' },
      { name: 'Lonavala Cafe Racer Pitstop', type: 'cafe', weather: '22°C · Rainy', advice: 'Waterproof liner on', lat: '18.75', lon: '73.40' },
      { name: 'Kolhapur Petrol Junction', type: 'gas', weather: '27°C · Sunny', advice: 'Refuel parallel-twin tank', lat: '16.70', lon: '74.24' },
      { name: 'Amboli Ghat Lookout', type: 'scenic', weather: '18°C · Dense Fog', advice: 'Halogen fog-lamps active', lat: '15.96', lon: '74.00' },
      { name: 'Goa Beach Terminus', type: 'end', weather: '31°C · Humid', advice: 'Café racer parade', lat: '15.29', lon: '73.98' }
    ]
  },
  {
    id: 't2',
    name: 'Ladakh High Altitude Pass',
    from: 'Manali',
    to: 'Leh',
    distance: 430,
    checkpoints: [
      { name: 'Manali Foothills', type: 'start', weather: '14°C · Overcast', advice: 'Heavy thermal base layers', lat: '32.23', lon: '77.18' },
      { name: 'Atal Tunnel Checkpoint', type: 'scenic', weather: '8°C · Cold span', advice: 'Check tyre pressure cold', lat: '32.44', lon: '77.16' },
      { name: 'Keylong Service Pit', type: 'gas', weather: '11°C · Sunny', advice: 'Top up semi-synthetic oil', lat: '32.57', lon: '77.03' },
      { name: 'Baralacha-La pass (4890m)', type: 'scenic', weather: '-2°C · Snowing', advice: 'Caution: Ice on road', lat: '32.73', lon: '77.42' },
      { name: 'Leh Town Terminus', type: 'end', weather: '6°C · Crisp Air', advice: 'Rider congratulations', lat: '34.15', lon: '77.57' }
    ]
  },
  {
    id: 't3',
    name: 'Deccan Heritage Trail',
    from: 'Bangalore',
    to: 'Hampi',
    distance: 340,
    checkpoints: [
      { name: 'Bangalore North Gate', type: 'start', weather: '26°C · Perfect', advice: 'Standard riding suit', lat: '12.97', lon: '77.59' },
      { name: 'Tumkur Highway Cafe', type: 'cafe', weather: '30°C · Sunny', advice: 'Hydration break', lat: '13.33', lon: '77.10' },
      { name: 'Chitradurga Stone Fort', type: 'scenic', weather: '32°C · Sunny', advice: 'Sunscreen & visor down', lat: '14.22', lon: '76.40' },
      { name: 'Hampi Ruins Terminus', type: 'end', weather: '34°C · Dry heat', advice: 'Sunset photography', lat: '15.33', lon: '76.46' }
    ]
  }
];

export default function TouringPage() {
  const [from, setFrom] = useState('Mumbai');
  const [to, setTo] = useState('Goa');
  const [distance, setDistance] = useState(580);
  const [plans, setPlans] = useState(() => loadJSON(STORAGE, []));

  // Map Filter Layers
  const [showGas, setShowGas] = useState(true);
  const [showCafes, setShowCafes] = useState(true);
  const [showWeather, setShowWeather] = useState(true);

  // Active Selected preset checkpoints list
  const [activeCheckpoints, setActiveCheckpoints] = useState(PRESET_TRAILS[0].checkpoints);
  const [hoveredCp, setHoveredCp] = useState(null);

  const fuelNeeded = ((distance / 24) * 1.05).toFixed(1);
  const fuelCost = Math.round((distance / 24) * 105);
  const stops = Math.max(1, Math.floor(distance / 220));

  // Handle Preset Trail Select
  const selectTrail = (trail) => {
    setFrom(trail.from);
    setTo(trail.to);
    setDistance(trail.distance);
    setActiveCheckpoints(trail.checkpoints);
  };

  // Save Trip Plan
  const savePlan = () => {
    const plan = {
      id: crypto.randomUUID(),
      from,
      to,
      distance,
      fuelNeeded,
      fuelCost,
      stops,
      createdAt: Date.now(),
    };
    const next = [plan, ...plans];
    setPlans(next);
    saveJSON(STORAGE, next);
  };

  // Export GPX XML utility
  const exportGpx = () => {
    const trackPoints = activeCheckpoints.map(cp => 
      `      <trkpt lat="${cp.lat || '0'}" lon="${cp.lon || '0'}">
        <name>${cp.name}</name>
        <desc>Weather: ${cp.weather} - Gear: ${cp.advice}</desc>
      </trkpt>`
    ).join('\n');

    const gpxContent = `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="GT650 Touring Console" xmlns="http://www.topografix.com/GPX/1/1">
  <metadata>
    <name>GT650 Tour: ${from} to ${to}</name>
    <desc>Custom café racer plan: ${distance} km, Fuel needed: ${fuelNeeded}L. Presets via Royal Enfield Configurator.</desc>
    <time>${new Date().toISOString()}</time>
  </metadata>
  <trk>
    <name>${from} to ${to} Route</name>
    <trkseg>
${trackPoints}
    </trkseg>
  </trk>
</gpx>`;

    const blob = new Blob([gpxContent], { type: 'application/gpx+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `gt650_tour_${from.toLowerCase()}_to_${to.toLowerCase()}.gpx`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-black py-12 px-4 md:px-12 text-white">
      <div className="max-w-6xl mx-auto">
        
        {/* Title */}
        <span className="text-red-500 text-xs tracking-[0.25em] uppercase font-semibold mb-3 block">
          GT 650 Navigation
        </span>
        <h1 className="text-4xl font-black mb-10 uppercase tracking-wider">
          Touring &amp; Route <span className="text-red-600">Planner</span>
        </h1>

        {/* Trail Presets Slider */}
        <div className="mb-8">
          <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold mb-3">
            Select Café Racer Trials Presets
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {PRESET_TRAILS.map((trail) => (
              <button
                key={trail.id}
                type="button"
                onClick={() => selectTrail(trail)}
                className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                  from === trail.from & to === trail.to
                    ? 'border-red-500 bg-red-950/10 shadow-[0_0_20px_rgba(190,15,15,0.15)]'
                    : 'border-zinc-800 bg-zinc-900/30 hover:border-zinc-700'
                }`}
              >
                <div>
                  <h3 className="font-bold text-sm text-white">{trail.name}</h3>
                  <p className="text-[10px] text-zinc-400 mt-1">
                    {trail.from} → {trail.to}
                  </p>
                </div>
                <div className="flex justify-between items-center w-full mt-4 border-t border-zinc-800/80 pt-2 text-[10px] font-mono">
                  <span className="text-red-500 font-bold">{trail.distance} km</span>
                  <span className="text-zinc-500">{trail.checkpoints.length} nodes</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start mb-10">
          
          {/* LEFT: MAP INTERACTION & METRICS */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* VECTOR MAP PANEL */}
            <div className="glass-card p-6 rounded-3xl border border-zinc-800 bg-zinc-950/60 relative overflow-hidden">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <Compass className="text-red-500 animate-spin" size={16} />
                  <h2 className="text-xs uppercase tracking-widest text-zinc-400 font-bold">
                    Interactive Route Canvas
                  </h2>
                </div>

                {/* Layer Filters */}
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowGas(!showGas)}
                    className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all border ${
                      showGas ? 'bg-blue-900/30 border-blue-800/50 text-blue-400' : 'bg-zinc-900 border-zinc-800 text-zinc-500'
                    }`}
                  >
                    ⛽ Gas
                  </button>
                  <button
                    onClick={() => setShowCafes(!showCafes)}
                    className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all border ${
                      showCafes ? 'bg-emerald-900/30 border-emerald-800/50 text-emerald-400' : 'bg-zinc-900 border-zinc-800 text-zinc-500'
                    }`}
                  >
                    ☕ Pitstops
                  </button>
                  <button
                    onClick={() => setShowWeather(!showWeather)}
                    className={`px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all border ${
                      showWeather ? 'bg-amber-900/30 border-amber-800/50 text-amber-400' : 'bg-zinc-900 border-zinc-800 text-zinc-500'
                    }`}
                  >
                    ⛅ Weather
                  </button>
                </div>
              </div>

              {/* Dynamic SVG Visual Map */}
              <div className="w-full h-[220px] bg-zinc-900/40 rounded-2xl border border-zinc-900/80 relative flex items-center justify-center">
                <svg className="w-5/6 h-3/4 text-zinc-800" viewBox="0 0 600 150" fill="none">
                  {/* Connecting Road Line */}
                  <path
                    d="M 50 75 Q 180 20 300 75 T 550 75"
                    stroke="#3f3f46"
                    strokeWidth="4"
                    strokeDasharray="6, 6"
                  />
                  <path
                    d="M 50 75 Q 180 20 300 75 T 550 75"
                    stroke="#ef4444"
                    strokeWidth="2"
                    strokeOpacity="0.4"
                  />

                  {/* Render Checkpoints nodes */}
                  {activeCheckpoints.map((cp, idx) => {
                    // Spread points evenly across coordinate span
                    const x = 50 + (idx * (500 / (activeCheckpoints.length - 1)));
                    // Calculate curve y value mirroring path Q/T logic
                    const y = 75 - (Math.sin((idx / (activeCheckpoints.length - 1)) * Math.PI) * 45);

                    // Skip markers if filter layer toggled off
                    if (cp.type === 'gas' && !showGas) return null;
                    if (cp.type === 'cafe' && !showCafes) return null;

                    const color = cp.type === 'start' || cp.type === 'end' ? '#be0f0f' :
                                  cp.type === 'gas' ? '#3b82f6' :
                                  cp.type === 'cafe' ? '#10b981' : '#f59e0b';

                    return (
                      <g
                        key={cp.name}
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredCp(cp)}
                        onMouseLeave={() => setHoveredCp(null)}
                      >
                        {/* Glow ring */}
                        <circle cx={x} cy={y} r="12" fill={color} fillOpacity="0.15" className="animate-pulse" />
                        {/* Inner node */}
                        <circle cx={x} cy={y} r="5" fill={color} stroke="#000" strokeWidth="1.5" />
                        
                        {/* Label text */}
                        <text
                          x={x}
                          y={y - 12}
                          textAnchor="middle"
                          fill="#888"
                          fontSize="7"
                          fontWeight="bold"
                          className="uppercase font-mono tracking-widest pointer-events-none"
                        >
                          {cp.name.slice(0, 10)}...
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Checkpoint Hover Info Overlay Panel */}
                {hoveredCp && (
                  <div className="absolute bottom-4 left-4 bg-black/90 border border-zinc-800 rounded-xl p-3 flex gap-2.5 items-start max-w-xs shadow-2xl animate-fade-in">
                    <div className="w-2 h-2 rounded-full bg-red-500 mt-1 shrink-0" />
                    <div>
                      <h4 className="text-[10px] font-bold uppercase tracking-wider text-white">
                        {hoveredCp.name}
                      </h4>
                      <p className="text-[9px] text-zinc-500 mt-0.5">
                        📍 Lat/Lon: {hoveredCp.lat}, {hoveredCp.lon}
                      </p>
                      {showWeather && (
                        <p className="text-[9px] text-amber-400 mt-1 flex items-center gap-1">
                          <CloudSun size={12} /> {hoveredCp.weather}
                        </p>
                      )}
                      <p className="text-[9px] text-zinc-300 italic mt-1 leading-normal">
                        Rider advice: {hoveredCp.advice}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Checkpoint nodes descriptions ledger list */}
            <div className="glass-card p-6 rounded-3xl border border-zinc-800 bg-zinc-950/20">
              <h3 className="text-xs uppercase tracking-widest text-zinc-500 font-bold mb-4">
                Trail Manifest &amp; Weather Overlays
              </h3>
              <div className="space-y-3">
                {activeCheckpoints.map((cp, idx) => (
                  <div
                    key={cp.name}
                    className="flex gap-4 p-4 rounded-xl border border-zinc-900 bg-zinc-950/40 hover:border-zinc-800 transition-all items-center"
                  >
                    <div className="w-7 h-7 rounded-full bg-zinc-900 border border-zinc-800 text-[10px] flex items-center justify-center font-bold text-red-500 font-mono shrink-0">
                      {idx + 1}
                    </div>

                    <div className="flex-1 min-w-0 grid sm:grid-cols-3 gap-2">
                      <div className="truncate">
                        <p className="text-xs font-bold text-white uppercase tracking-wide truncate">{cp.name}</p>
                        <p className="text-[9px] text-zinc-500 mt-0.5 uppercase font-semibold">
                          Node category: {cp.type}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs text-amber-400">
                        <CloudSun size={14} className="shrink-0" />
                        <span className="truncate">{cp.weather}</span>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs text-zinc-400 italic">
                        <AlertCircle size={14} className="text-zinc-600 shrink-0" />
                        <span className="truncate">{cp.advice}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: MANUAL ROUTE CONTROLS */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* PLANNER CARD */}
            <div className="glass-card p-6 rounded-3xl border border-zinc-800 bg-zinc-950/60 flex flex-col gap-4">
              <h2 className="text-lg font-bebas tracking-wide uppercase flex items-center gap-2">
                <MapPin className="text-red-500" size={18} /> Route Planner
              </h2>
              
              <div>
                <label className="block text-[9px] uppercase tracking-widest text-zinc-500 font-bold mb-1">
                  From Terminus
                </label>
                <input
                  placeholder="Start Location"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs focus:outline-none focus:border-red-700/60 placeholder:text-zinc-600 text-white"
                />
              </div>

              <div>
                <label className="block text-[9px] uppercase tracking-widest text-zinc-500 font-bold mb-1">
                  To Terminus
                </label>
                <input
                  placeholder="End Destination"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs focus:outline-none focus:border-red-700/60 placeholder:text-zinc-600 text-white"
                />
              </div>

              <div>
                <div className="flex justify-between items-baseline text-[9px] uppercase tracking-widest text-zinc-500 font-bold mb-1">
                  <span>Total Distance</span>
                  <span className="font-mono text-white text-xs">{distance} km</span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={800}
                  value={distance}
                  onChange={(e) => setDistance(Number(e.target.value))}
                  className="w-full mt-2 accent-red-600 cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800">
                  <p className="text-lg font-black text-red-500 font-mono">{fuelNeeded}</p>
                  <p className="text-[8px] uppercase tracking-wider text-zinc-500 font-bold mt-0.5">Fuel L</p>
                </div>
                <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800">
                  <p className="text-lg font-black font-mono">₹{fuelCost}</p>
                  <p className="text-[8px] uppercase tracking-wider text-zinc-500 font-bold mt-0.5">Cost</p>
                </div>
                <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800">
                  <p className="text-lg font-black font-mono">{stops}</p>
                  <p className="text-[8px] uppercase tracking-wider text-zinc-500 font-bold mt-0.5">Stops</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-2 mt-2">
                <button
                  type="button"
                  onClick={savePlan}
                  className="w-full py-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-bold uppercase tracking-widest rounded-xl transition-all"
                >
                  Save Local Trip
                </button>
                <button
                  type="button"
                  onClick={exportGpx}
                  className="w-full py-3 bg-red-700 hover:bg-red-600 text-xs font-bold uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(190,15,15,0.3)] text-white"
                >
                  <Download size={14} /> Export GPX Data
                </button>
              </div>
            </div>

            {/* Saved local trips list panel */}
            {plans.length > 0 && (
              <div className="glass-card p-6 rounded-3xl border border-zinc-800 bg-zinc-950/20">
                <h3 className="text-xs uppercase tracking-widest text-zinc-500 font-bold mb-3">
                  Saved Local Trips
                </h3>
                <ul className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                  {plans.map((p) => (
                    <li
                      key={p.id}
                      className="p-3 rounded-xl border border-zinc-900 bg-zinc-950/50 flex flex-col gap-1 hover:border-zinc-800 transition-all text-xs"
                    >
                      <div className="flex justify-between items-baseline font-bold">
                        <span className="text-white truncate uppercase font-bebas tracking-wide">
                          {p.from} → {p.to}
                        </span>
                        <span className="font-mono text-red-500 text-[10px]">{p.distance} km</span>
                      </div>
                      <div className="flex justify-between items-center text-[10px] text-zinc-500 font-mono mt-1">
                        <span>Fuel: {p.fuelNeeded} L</span>
                        <span>₹{p.fuelCost}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          </div>
          
        </div>
      </div>
      <Footer />
    </div>
  );
}
