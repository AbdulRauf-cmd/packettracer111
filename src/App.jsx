import { useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import HeroSection from './components/HeroSection';
import SimulationSection from './components/SimulationSection';
import NetworkVisualization from './components/NetworkVisualization';
import ExplanationPanel from './components/ExplanationPanel';
import FailureSection from './components/FailureSection';
import GlobalRoutingSection from './components/GlobalRoutingSection';
import ProtocolStackSection from './components/ProtocolStackSection';
import InvisibleVisibleSection from './components/InvisibleVisibleSection';
import FinalCTA from './components/FinalCTA';
import SoundToggle from './components/SoundToggle';
import { useSimulation } from './hooks/useSimulation';
import { useSound } from './hooks/useSound';

const GlobalParallaxBackground = () => {
  const { scrollYProgress } = useScroll();
  // Extremely smooth spring for buttery parallax
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 40, damping: 20, restDelta: 0.001 });

  // Transform scroll progress (0 to 1) into pixel/percentage offsets
  const y1 = useTransform(smoothScroll, [0, 1], ['0%', '200%']);
  const x1 = useTransform(smoothScroll, [0, 1], ['0%', '50%']);

  const y2 = useTransform(smoothScroll, [0, 1], ['50%', '-150%']);
  const x2 = useTransform(smoothScroll, [0, 1], ['50%', '-50%']);

  const y3 = useTransform(smoothScroll, [0, 1], ['150%', '-100%']);
  const scale3 = useTransform(smoothScroll, [0, 0.5, 1], [0.8, 1.8, 0.8]);

  const bgY = useTransform(smoothScroll, [0, 1], ['0%', '30%']);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#03040B]">
      {/* Moving Grid */}
      <motion.div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(#6366F1 1px, transparent 1px), linear-gradient(90deg, #6366F1 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          y: bgY,
          scale: 1.2 // Prevent edges from showing when translating
        }}
      />
      {/* Orb 1: Electric Indigo */}
      <motion.div 
        style={{ x: x1, y: y1 }} 
        className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] rounded-full mix-blend-screen filter blur-[120px] opacity-40 bg-[radial-gradient(circle,#6366F1_0%,transparent_70%)]" 
      />
      {/* Orb 2: Fuchsia */}
      <motion.div 
        style={{ x: x2, y: y2 }} 
        className="absolute top-[30%] right-[-10%] w-[1000px] h-[1000px] rounded-full mix-blend-screen filter blur-[150px] opacity-20 bg-[radial-gradient(circle,#D946EF_0%,transparent_70%)]" 
      />
      {/* Orb 3: Teal */}
      <motion.div 
        style={{ scale: scale3, y: y3 }} 
        className="absolute top-[80%] left-[20%] w-[600px] h-[600px] rounded-full mix-blend-screen filter blur-[100px] opacity-20 bg-[radial-gradient(circle,#2DD4BF_0%,transparent_70%)]" 
      />
    </div>
  );
};

function App() {
  const sim = useSimulation();
  const sound = useSound();

  // Track global mouse position for ambient lighting
  useEffect(() => {
    const handleMouseMove = (e) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Play sounds on state transitions
  useEffect(() => {
    if (!sound.isMuted) {
      const { state } = sim;
      if (state === 'DEVICE_TO_ROUTER' || state === 'ROUTER_TO_ISP' || 
          state === 'ISP_TO_INTERNET' || state === 'INTERNET_TO_SERVER' || 
          state === 'SERVER_TO_DESTINATION') {
        sound.playHop();
      }
      if (state === 'DELIVERED') {
        sound.playSuccess();
      }
    }
  }, [sim.state]);

  // Play error sound on failure
  useEffect(() => {
    if (sim.toastMessage?.type === 'danger' && !sound.isMuted) {
      sound.playError();
    }
  }, [sim.toastMessage]);

  return (
    <div className="min-h-screen bg-transparent">
      <GlobalParallaxBackground />
      <SoundToggle isMuted={sound.isMuted} toggleMute={sound.toggleMute} />

      <main>
        <HeroSection />

        <SimulationSection
          state={sim.state}
          message={sim.message}
          setMessage={sim.setMessage}
          isRunning={sim.isRunning}
          send={sim.send}
          reset={sim.reset}
          packetsSent={sim.packetsSent}
          hops={sim.hops}
          failedPath={sim.failedPath}
        >
          <NetworkVisualization
            state={sim.state}
            progress={sim.progress}
            activePath={sim.activePath}
            failedPath={sim.failedPath}
            activeNode={sim.getActiveNode()}
            isRunning={sim.isRunning || sim.state === 'DELIVERED'}
          />
          <ExplanationPanel
            currentStepIndex={sim.getCurrentStepIndex()}
            state={sim.state}
            progress={sim.getOverallProgress()}
            activePath={sim.activePath}
            hops={sim.hops}
            isRunning={sim.isRunning}
            message={sim.message}
          />
        </SimulationSection>

        <ProtocolStackSection playTick={sound.playTick} />

        <GlobalRoutingSection playSonar={sound.playSonar} />

        <FailureSection
          failedPath={sim.failedPath}
          simulateFailure={sim.simulateFailure}
          restoreNetwork={sim.restoreNetwork}
          toastMessage={sim.toastMessage}
          send={sim.send}
          isRunning={sim.isRunning}
        />

        <InvisibleVisibleSection />

        <FinalCTA packetsSent={sim.packetsSent} />
      </main>

      {/* Footer */}
      <footer className="py-8 px-4 text-center border-t border-[rgba(255,255,255,0.05)] bg-transparent">
        <p className="text-[#A5B4FC]/50 text-xs">
          PACKET — An interactive visualization of internet data flow.
          All network data shown is simulated for educational purposes.
        </p>
      </footer>
    </div>
  );
}

export default App;
