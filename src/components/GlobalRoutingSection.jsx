import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe2 } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1];

// Stylized city nodes (relative to an 800x400 viewBox)
const CITIES = {
  SFO: { x: 120, y: 160, label: 'San Francisco', lat: '37.7° N' },
  NYC: { x: 230, y: 140, label: 'New York', lat: '40.7° N' },
  SAO: { x: 300, y: 280, label: 'São Paulo', lat: '23.5° S' },
  LON: { x: 400, y: 110, label: 'London', lat: '51.5° N' },
  FRA: { x: 430, y: 120, label: 'Frankfurt', lat: '50.1° N' },
  DXB: { x: 530, y: 180, label: 'Dubai', lat: '25.2° N' },
  SIN: { x: 630, y: 240, label: 'Singapore', lat: '1.3° N' },
  TYO: { x: 720, y: 150, label: 'Tokyo', lat: '35.6° N' },
  SYD: { x: 740, y: 320, label: 'Sydney', lat: '33.8° S' },
};

const ROUTES = [
  { id: '1', from: 'SFO', to: 'NYC', ms: 14 },
  { id: '2', from: 'NYC', to: 'LON', ms: 76 },
  { id: '3', from: 'LON', to: 'FRA', ms: 12 },
  { id: '4', from: 'FRA', to: 'DXB', ms: 95 },
  { id: '5', from: 'DXB', to: 'SIN', ms: 74 },
  { id: '6', from: 'SIN', to: 'TYO', ms: 68 },
  { id: '7', from: 'SIN', to: 'SYD', ms: 92 },
  { id: '8', from: 'NYC', to: 'SAO', ms: 110 },
  { id: '9', from: 'SFO', to: 'TYO', ms: 120 },
];

export default function GlobalRoutingSection({ playSonar }) {
  const [activeRouteIndex, setActiveRouteIndex] = useState(-1);
  const [isRunning, setIsRunning] = useState(false);
  const [metrics, setMetrics] = useState({ totalPing: 0, hops: 0 });

  const startGlobalTrace = () => {
    if (isRunning) return;
    setIsRunning(true);
    setActiveRouteIndex(-1);
    setMetrics({ totalPing: 0, hops: 0 });

    if (playSonar) playSonar();

    // Sequence the route animation (SFO -> NYC -> LON -> FRA -> DXB -> SIN -> SYD)
    const traceSequence = ['1', '2', '3', '4', '5', '7'];
    
    traceSequence.forEach((routeId, idx) => {
      setTimeout(() => {
        const routeObj = ROUTES.find(r => r.id === routeId);
        setActiveRouteIndex(idx);
        setMetrics(prev => ({
          totalPing: prev.totalPing + routeObj.ms,
          hops: prev.hops + 1
        }));
      }, idx * 800 + 400); // 800ms per hop
    });

    setTimeout(() => {
      setIsRunning(false);
    }, traceSequence.length * 800 + 1000);
  };

  return (
    <section className="relative py-24 px-4 md:px-8 border-t border-[rgba(255,255,255,0.05)] bg-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
          <motion.div 
            className="flex-1"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
          >
            <p className="text-sm tracking-[0.2em] uppercase text-[#6366F1] mb-3 font-semibold">Global Infrastructure</p>
            <h2 className="text-3xl md:text-5xl font-bold text-[#FFFFFF] mb-4">
              THE PHYSICAL INTERNET
            </h2>
            <p className="text-[#A5B4FC] text-lg leading-relaxed mb-8">
              Data doesn't travel through empty space. It moves as light through millions of miles of submarine fiber optic cables resting on the ocean floor. See how a packet travels from California to Australia.
            </p>
            <button
              onClick={startGlobalTrace}
              disabled={isRunning}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm
                bg-[rgba(45,212,191,0.1)] border border-[rgba(45,212,191,0.3)] text-[#2DD4BF] 
                hover:bg-[rgba(45,212,191,0.2)] transition-all cursor-pointer backdrop-blur-md
                disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Globe2 size={18} />
              {isRunning ? 'TRACING...' : 'TRACE TRANS-PACIFIC ROUTE'}
            </button>
          </motion.div>

          <motion.div 
            className="w-full md:w-64 glass-panel p-6 flex flex-col gap-4"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: 0.2 }}
          >
            <div className="border-b border-[rgba(255,255,255,0.1)] pb-4">
              <span className="text-[#A5B4FC] text-xs uppercase tracking-widest block mb-1">Latency (RTT)</span>
              <span className="text-3xl font-mono font-light text-[#6366F1]">
                {metrics.totalPing}<span className="text-lg opacity-60">ms</span>
              </span>
            </div>
            <div>
              <span className="text-[#A5B4FC] text-xs uppercase tracking-widest block mb-1">Total Hops</span>
              <span className="text-3xl font-mono font-light text-[#FFFFFF]">
                {metrics.hops}
              </span>
            </div>
            {isRunning && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="mt-2 text-xs text-[#2DD4BF] font-mono uppercase"
              >
                Data in transit...
              </motion.div>
            )}
          </motion.div>
        </div>

        <motion.div 
          className="relative w-full aspect-[2/1] bg-[rgba(255,255,255,0.02)] rounded-3xl border border-[rgba(255,255,255,0.05)] overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease, delay: 0.4 }}
        >
          {/* Subtle stylized grid background */}
          <div className="absolute inset-0 opacity-[0.1]"
            style={{ backgroundImage: 'linear-gradient(#2DD4BF 1px, transparent 1px), linear-gradient(90deg, #2DD4BF 1px, transparent 1px)', backgroundSize: '40px 40px' }}
          />
          
          <svg viewBox="0 0 800 400" className="w-full h-full absolute inset-0">
            <defs>
              <filter id="map-glow">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Base routes (dim) */}
            {ROUTES.map((route, i) => {
              const from = CITIES[route.from];
              const to = CITIES[route.to];
              // Draw an arc (quadratic bezier) to simulate global curvature
              const cx = (from.x + to.x) / 2;
              const cy = Math.min(from.y, to.y) - 60; 
              
              return (
                <path 
                  key={`base-${i}`}
                  d={`M ${from.x} ${from.y} Q ${cx} ${cy} ${to.x} ${to.y}`}
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
              );
            })}

            {/* Active route animation */}
            {activeRouteIndex >= 0 && (() => {
              const sequenceIds = ['1', '2', '3', '4', '5', '7'];
              return sequenceIds.map((routeId, idx) => {
                if (idx > activeRouteIndex) return null;
                const route = ROUTES.find(r => r.id === routeId);
                const from = CITIES[route.from];
                const to = CITIES[route.to];
                const cx = (from.x + to.x) / 2;
                const cy = Math.min(from.y, to.y) - 60;
                
                return (
                  <motion.path 
                    key={`active-${idx}`}
                    d={`M ${from.x} ${from.y} Q ${cx} ${cy} ${to.x} ${to.y}`}
                    fill="none"
                    stroke="#2DD4BF"
                    strokeWidth="3"
                    filter="url(#map-glow)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                );
              });
            })()}

            {/* Cities */}
            {Object.entries(CITIES).map(([key, city]) => {
              const isActive = activeRouteIndex >= 0 && (
                ['1', '2', '3', '4', '5', '7'].slice(0, activeRouteIndex + 1).some(id => ROUTES.find(r => r.id === id).from === key || ROUTES.find(r => r.id === id).to === key)
              );

              return (
                <g key={key} transform={`translate(${city.x}, ${city.y})`}>
                  <motion.circle 
                    r={isActive ? 6 : 4} 
                    fill={isActive ? '#6366F1' : '#A5B4FC'} 
                    animate={isActive ? { scale: [1, 1.5, 1], opacity: [1, 0.5, 1] } : {}}
                    transition={isActive ? { duration: 1.5, repeat: Infinity } : {}}
                  />
                  {isActive && (
                    <motion.circle 
                      r="6" 
                      fill="none" 
                      stroke="#D946EF" 
                      strokeWidth="2"
                      initial={{ scale: 1, opacity: 0.8 }}
                      animate={{ scale: 4, opacity: 0 }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                    />
                  )}
                  <text 
                    y="20" 
                    textAnchor="middle" 
                    fill={isActive ? '#FFFFFF' : '#A5B4FC'} 
                    fontSize="10" 
                    fontWeight={isActive ? "bold" : "normal"}
                  >
                    {city.label}
                  </text>
                  <text 
                    y="32" 
                    textAnchor="middle" 
                    fill="rgba(255,255,255,0.4)" 
                    fontSize="8" 
                    fontFamily="monospace"
                  >
                    {city.lat}
                  </text>
                </g>
              );
            })}
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
