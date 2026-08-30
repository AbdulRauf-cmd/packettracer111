import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';

const ease = [0.22, 1, 0.36, 1];

const concepts = [
  {
    title: 'DATA',
    description: 'Everything you send online — messages, photos, video — becomes digital data.',
    icon: DataIcon,
    color: '#6366F1',
  },
  {
    title: 'PACKETS',
    description: 'Your data is split into small packets, each finding its own way through the network.',
    icon: PacketsIcon,
    color: '#6366F1',
  },
  {
    title: 'ROUTES',
    description: 'Packets travel through many possible paths, choosing the fastest route available.',
    icon: RoutesIcon,
    color: '#6366F1',
  },
  {
    title: 'DESTINATION',
    description: 'At the other end, packets reassemble into the original message, delivered in milliseconds.',
    icon: DestinationIcon,
    color: '#2DD4BF',
  },
];

const TiltCard = ({ concept, index }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.15, duration: 0.7, ease }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="glass-panel p-6 md:p-8 group relative
        hover:border-[rgba(99, 102, 241,0.2)] transition-colors duration-500"
    >
      <div 
        style={{ transform: "translateZ(30px)" }} 
        className="mb-5 w-12 h-12 rounded-xl bg-[rgba(99, 102, 241,0.06)] 
        flex items-center justify-center group-hover:bg-[rgba(99, 102, 241,0.12)]
        transition-colors duration-500 shadow-inner"
      >
        <concept.icon color={concept.color} />
      </div>
      <h3 style={{ transform: "translateZ(20px)" }} className="text-[#FFFFFF] font-bold text-lg tracking-wider mb-3">
        {concept.title}
      </h3>
      <p style={{ transform: "translateZ(10px)" }} className="text-[#A5B4FC] text-sm leading-relaxed">
        {concept.description}
      </p>
      
      {/* Glossy overlay effect */}
      <div className="absolute inset-0 pointer-events-none rounded-xl bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 mix-blend-overlay"></div>
    </motion.div>
  );
};

export default function InvisibleVisibleSection() {
  return (
    <section className="relative py-20 md:py-32 px-4 md:px-8" aria-label="Concepts explained" style={{ perspective: 1200 }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-[#FFFFFF] mb-4">
            THE INTERNET IS INVISIBLE.
            <br />
            <span className="text-[#6366F1] drop-shadow-md">THE JOURNEY ISN'T.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {concepts.map((concept, i) => (
            <TiltCard key={concept.title} concept={concept} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

// Animated icons
function DataIcon({ color }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <motion.rect
        x="3" y="3" width="18" height="18" rx="3"
        stroke={color} strokeWidth="1.5"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, repeat: Infinity, repeatType: 'loop', ease: 'linear' }}
      />
      <motion.line x1="8" y1="9" x2="16" y2="9" stroke={color} strokeWidth="1.5" strokeLinecap="round" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity }} />
      <motion.line x1="8" y1="13" x2="14" y2="13" stroke={color} strokeWidth="1.5" strokeLinecap="round" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: 0.3 }} />
      <motion.line x1="8" y1="17" x2="12" y2="17" stroke={color} strokeWidth="1.5" strokeLinecap="round" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: 0.6 }} />
    </svg>
  );
}

function PacketsIcon({ color }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      {[0, 1, 2].map((i) => (
        <motion.rect
          key={i} x={4 + i * 6} y={8} width="6" height="8" rx="1.5" stroke={color} strokeWidth="1.5" fill="none"
          animate={{ x: [4 + i * 6, 4 + i * 6 + 2, 12 - 3, 12 - 3, 4 + i * 6], opacity: [1, 1, 0.8, 0.8, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.1 }}
        />
      ))}
    </svg>
  );
}

function RoutesIcon({ color }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <motion.path d="M4 12h4l2-4 4 8 2-4h4" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" initial={{ pathLength: 0 }} animate={{ pathLength: [0, 1, 1, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} />
      <circle cx="4" cy="12" r="2" fill={color} opacity={0.3} />
      <circle cx="20" cy="12" r="2" fill={color} opacity={0.3} />
    </svg>
  );
}

function DestinationIcon({ color }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <motion.path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" fill="none" animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} />
    </svg>
  );
}
