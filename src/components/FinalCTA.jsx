import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useEffect } from 'react';

const ease = [0.22, 1, 0.36, 1];

const AuroraBackgroundCTA = ({ mouseX, mouseY }) => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-50">
      <motion.div
        className="absolute top-1/2 left-0 w-[600px] h-[600px] rounded-full mix-blend-screen filter blur-[100px] opacity-30 -translate-y-1/2"
        style={{
          background: 'radial-gradient(circle, #D946EF 0%, transparent 70%)',
          x: useTransform(mouseX, [0, typeof window !== 'undefined' ? window.innerWidth : 1000], [0, 100]),
        }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-[800px] h-[800px] rounded-full mix-blend-screen filter blur-[120px] opacity-30"
        style={{
          background: 'radial-gradient(circle, #6366F1 0%, transparent 70%)',
          x: useTransform(mouseX, [0, typeof window !== 'undefined' ? window.innerWidth : 1000], [0, -100]),
        }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
    </div>
  );
};

export default function FinalCTA({ packetsSent }) {
  const mouseX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth / 2 : 0);
  const mouseY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight / 2 : 0);

  const handleMouseMove = (e) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  const scrollToSimulator = () => {
    const el = document.getElementById('simulator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        const input = el.querySelector('input[type="text"]');
        if (input) input.focus();
      }, 800);
    }
  };

  return (
    <section 
      className="relative py-24 md:py-40 px-4 md:px-8 overflow-hidden bg-transparent" 
      aria-label="Call to action"
      onMouseMove={handleMouseMove}
    >
      {/* Background canvas replacement with beautiful Aurora */}
      

      {/* Grid overlay for texture */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.h2
          className="text-3xl md:text-5xl lg:text-6xl font-bold text-[#FFFFFF] mb-6 drop-shadow-xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
        >
          EVERY CLICK HAS A JOURNEY.
        </motion.h2>

        <motion.p
          className="text-[#A5B4FC] text-lg md:text-xl mb-10 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease, delay: 0.15 }}
        >
          The next time you send a message, remember: invisible packets are already
          moving through a massive global network.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease, delay: 0.3 }}
        >
          <button
            onClick={scrollToSimulator}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-base
              bg-[rgba(99, 102, 241,0.1)] border border-[rgba(99, 102, 241,0.3)] text-[#6366F1] 
              hover:bg-[rgba(99, 102, 241,0.2)] hover:border-[#6366F1] 
              backdrop-blur-xl shadow-[0_0_30px_rgba(99, 102, 241,0.15)] 
              hover:shadow-[0_0_50px_rgba(99, 102, 241,0.3)]
              transition-all duration-300 cursor-pointer"
          >
            TRACE ANOTHER PACKET →
          </button>

          {packetsSent > 0 && (
            <motion.p
              className="mt-6 text-xs text-[#A5B4FC]/60 tabular-nums font-medium tracking-wide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Packets traced this session: {packetsSent}
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
