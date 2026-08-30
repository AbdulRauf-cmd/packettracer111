import React, { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const useCounter = (end, duration = 2000) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeOut * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return count;
};

const MagneticButton = ({ children, onClick, className }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set(((clientX - centerX) / width) * 16);
    y.set(((clientY - centerY) / height) * 16);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ x, y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className={`relative rounded-full px-8 py-4 font-semibold tracking-wide transition-colors ${className}`}
      aria-label="Send a data packet"
    >
      {children}
    </motion.button>
  );
};

// Organic interactive background
const AuroraBackground = ({ mouseX, mouseY }) => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Orb 1 - Top Left, Electric Indigo */}
      <motion.div
        className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full mix-blend-screen filter blur-[100px] opacity-40"
        style={{
          background: 'radial-gradient(circle, #6366F1 0%, transparent 70%)',
          x: useTransform(mouseX, [0, typeof window !== 'undefined' ? window.innerWidth : 1000], [0, 50]),
          y: useTransform(mouseY, [0, typeof window !== 'undefined' ? window.innerHeight : 1000], [0, 50]),
        }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Orb 2 - Bottom Right, Fuchsia */}
      <motion.div
        className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full mix-blend-screen filter blur-[120px] opacity-30"
        style={{
          background: 'radial-gradient(circle, #D946EF 0%, transparent 70%)',
          x: useTransform(mouseX, [0, typeof window !== 'undefined' ? window.innerWidth : 1000], [0, -50]),
          y: useTransform(mouseY, [0, typeof window !== 'undefined' ? window.innerHeight : 1000], [0, -50]),
        }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
      {/* Orb 3 - Center moving orb, Teal/Cyan */}
      <motion.div
        className="absolute top-1/2 left-1/2 w-[400px] h-[400px] rounded-full mix-blend-screen filter blur-[90px] opacity-20 -translate-x-1/2 -translate-y-1/2"
        style={{
          background: 'radial-gradient(circle, #2DD4BF 0%, transparent 70%)',
          x: useTransform(mouseX, [0, typeof window !== 'undefined' ? window.innerWidth : 1000], [-50, 50]),
          y: useTransform(mouseY, [0, typeof window !== 'undefined' ? window.innerHeight : 1000], [-50, 50]),
        }}
        animate={{ rotate: 360, scale: [0.8, 1.1, 0.8] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  );
};

export default function HeroSection() {
  const mouseX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth / 2 : 0);
  const mouseY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight / 2 : 0);
  const count = useCounter(4300000000, 2000); 

  const handleMouseMove = (e) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  const scrollToSimulator = (e) => {
    e.preventDefault();
    const simSection = document.getElementById('simulator');
    if (simSection) {
      simSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-transparent text-white font-sans"
    >
      

      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl w-full pt-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-[#6366F1] text-sm md:text-base tracking-[0.3em] font-semibold mb-6 uppercase"
        >
          The Invisible Internet
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-[#FFFFFF] mb-8 leading-tight tracking-tight drop-shadow-lg"
        >
          WHERE DOES <br className="hidden md:block" /> YOUR DATA GO?
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mb-8 flex flex-col items-center"
        >
          <div className="text-3xl md:text-4xl font-mono text-[#FFFFFF] font-light tracking-wider mb-2 drop-shadow-md">
            {count.toLocaleString()}
          </div>
          <p className="text-sm md:text-base text-[#A5B4FC]">
            packets travel the internet every second <span className="text-xs opacity-60">(illustrative figure)</span>
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-lg md:text-xl text-[#A5B4FC] max-w-2xl mb-12 leading-relaxed"
        >
          You click Send. In milliseconds, your message begins a journey through a network you can't see.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col items-center space-y-6"
        >
          <MagneticButton
            onClick={scrollToSimulator}
            className="bg-[rgba(99, 102, 241,0.1)] border border-[rgba(99, 102, 241,0.3)] text-[#6366F1] hover:bg-[rgba(99, 102, 241,0.2)] hover:border-[#6366F1] backdrop-blur-xl shadow-[0_0_30px_rgba(99, 102, 241,0.15)] hover:shadow-[0_0_40px_rgba(99, 102, 241,0.25)]"
          >
            SEND A DATA PACKET →
          </MagneticButton>

          <a
            href="#simulator"
            onClick={scrollToSimulator}
            className="text-sm text-[#A5B4FC] hover:text-[#FFFFFF] transition-colors underline underline-offset-4 opacity-80 hover:opacity-100"
          >
            Explore the invisible journey of information across the internet.
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-8 h-8 text-[#A5B4FC] opacity-60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
