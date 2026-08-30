import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Database, Lock, Radio } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1];

const LAYERS = [
  {
    id: 'app',
    name: 'APPLICATION',
    protocol: 'HTTP / TLS',
    icon: Lock,
    color: '#6366F1',
    desc: 'Encrypts your raw message and formats it for web servers.',
    code: 'GET /send HTTP/1.1\nHost: api.server.com'
  },
  {
    id: 'transport',
    name: 'TRANSPORT',
    protocol: 'TCP',
    icon: Layers,
    color: '#F59E0B',
    desc: 'Breaks the message into numbered segments and guarantees delivery.',
    code: 'Src Port: 54321\nDst Port: 443\nSeq: 1, Ack: 1'
  },
  {
    id: 'network',
    name: 'NETWORK',
    protocol: 'IPv4 / IPv6',
    icon: Database,
    color: '#2DD4BF',
    desc: 'Adds source and destination IP addresses so it can route across the internet.',
    code: 'Src IP: 192.168.1.5\nDst IP: 198.51.100.42\nTTL: 64'
  },
  {
    id: 'link',
    name: 'DATA LINK',
    protocol: 'Ethernet / WiFi',
    icon: Radio,
    color: '#818CF8',
    desc: 'Translates the packet into electrical or radio signals for the next physical router.',
    code: 'Src MAC: 0A:1B:2C:3D\nDst MAC: AA:BB:CC:DD'
  }
];

export default function ProtocolStackSection({ playTick }) {
  const [activeLayer, setActiveLayer] = useState(LAYERS[0].id);

  return (
    <section className="relative py-24 px-4 md:px-8 border-t border-[rgba(255,255,255,0.05)] bg-transparent">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
        
        {/* Left Side: The Stack Visualizer */}
        <div className="flex-1 w-full perspective-[1200px]">
          <div className="flex flex-col gap-4 transform-gpu rotate-x-12 rotate-y-[-10deg]">
            {LAYERS.map((layer, idx) => {
              const isActive = activeLayer === layer.id;
              
              return (
                <motion.div
                  key={layer.id}
                  onClick={() => {
                    setActiveLayer(layer.id);
                    if (playTick) playTick();
                  }}
                  whileHover={{ x: -10, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                  className={`relative p-6 cursor-pointer rounded-2xl border backdrop-blur-xl transition-all duration-300
                    ${isActive 
                      ? 'bg-[rgba(255,255,255,0.08)] border-[rgba(255,255,255,0.2)] shadow-2xl z-10' 
                      : 'bg-[rgba(255,255,255,0.02)] border-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.04)] z-0'
                    }`}
                  style={{
                    transformStyle: 'preserve-3d',
                    boxShadow: isActive ? `0 20px 40px -10px ${layer.color}40` : 'none'
                  }}
                >
                  <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-4">
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center shadow-inner"
                        style={{ backgroundColor: `${layer.color}15`, color: layer.color }}
                      >
                        <layer.icon size={24} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-[#FFFFFF] tracking-wider">{layer.name}</h3>
                        <p className="text-sm text-[#A5B4FC] font-mono">{layer.protocol}</p>
                      </div>
                    </div>
                    {isActive && (
                      <motion.div layoutId="active-indicator" className="w-2 h-2 rounded-full" style={{ backgroundColor: layer.color }} />
                    )}
                  </div>
                  
                  {/* The visual "Header + Payload" representation */}
                  <div className="mt-6 flex h-10 rounded-lg overflow-hidden border border-[rgba(255,255,255,0.1)] opacity-80">
                    {/* Header */}
                    <div 
                      className="w-1/4 flex items-center justify-center text-[10px] font-bold tracking-widest text-[#03040B]"
                      style={{ backgroundColor: layer.color }}
                    >
                      HEADER
                    </div>
                    {/* Payload (Representing encapsulated data) */}
                    <div className="w-3/4 bg-[#0E121E] flex items-center px-4 overflow-hidden relative">
                      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)' }} />
                      <span className="text-xs text-[#A5B4FC] font-mono z-10 truncate">
                        {idx === 0 ? '"Hello from the internet!"' : 'Encapsulated Payload...'}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Details panel */}
        <div className="flex-1 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
          >
            <p className="text-sm tracking-[0.2em] uppercase text-[#818CF8] mb-3 font-semibold">Anatomy of a Packet</p>
            <h2 className="text-3xl md:text-5xl font-bold text-[#FFFFFF] mb-6">
              THE PROTOCOL STACK
            </h2>
            <p className="text-[#A5B4FC] text-lg leading-relaxed mb-10">
              Before your message leaves your device, it gets wrapped in multiple layers of digital envelopes. Each layer adds a specific header that tells the network how to handle it. Click a layer to see what it does.
            </p>

            <AnimatePresence mode="wait">
              {LAYERS.map(layer => layer.id === activeLayer && (
                <motion.div
                  key={layer.id}
                  initial={{ opacity: 0, y: 10, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -10, filter: 'blur(10px)' }}
                  transition={{ duration: 0.3 }}
                  className="glass-panel p-6 border-l-4"
                  style={{ borderLeftColor: layer.color }}
                >
                  <h4 className="text-xl font-bold text-[#FFFFFF] mb-2">{layer.name} LAYER</h4>
                  <p className="text-[#A5B4FC] mb-6">{layer.desc}</p>
                  
                  <div className="bg-transparent rounded-lg p-4 font-mono text-xs text-[#EAF0FF] border border-[rgba(255,255,255,0.05)] overflow-x-auto whitespace-pre">
                    <span style={{ color: layer.color }}>// Raw header data inspection</span>
                    <br />
                    {layer.code}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
