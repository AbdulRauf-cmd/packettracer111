import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function TracerouteConsole({ state, isRunning, hops, failedPath }) {
  const [logs, setLogs] = useState([]);
  const containerRef = useRef(null);

  useEffect(() => {
    if (state === 'IDLE' && !isRunning) {
      setLogs(['> SYSTEM READY. Awaiting transmission...']);
      return;
    }

    const time = new Date().toISOString().split('T')[1].slice(0, 8);
    const addLog = (msg) => setLogs(prev => [...prev, `[${time}] ${msg}`]);

    switch (state) {
      case 'PACKETIZING':
        setLogs([]);
        addLog('> INIT TRACEROUTE to DESTINATION (198.51.100.42)');
        setTimeout(() => addLog('> Fragmenting payload (size=64 bytes)'), 200);
        setTimeout(() => addLog('> Encapsulating: IPv4 | TCP | payload'), 400);
        break;
      case 'DEVICE_TO_ROUTER':
        addLog('> Hop 1: 192.168.1.1 (Local Gateway)');
        addLog('>  |_ Latency: 2.1ms');
        break;
      case 'ROUTER_TO_ISP':
        addLog('> Hop 2: 10.14.22.1 (ISP Edge Node)');
        addLog('>  |_ Latency: 11.4ms');
        break;
      case 'ISP_TO_INTERNET':
        if (failedPath) {
          addLog('> [WARN] DETECTED LINK FAILURE ON PRIMARY PATH');
          addLog('> [INFO] INITIATING BGP REROUTE TO SECONDARY PATH...');
          setTimeout(() => addLog('> Hop 3: 172.64.99.2 (Failover Transit Exchange)'), 400);
          setTimeout(() => addLog('>  |_ BGP Route Selected: ASN 20940 (BACKUP)'), 400);
        } else {
          addLog('> Hop 3: 172.64.33.1 (Core Transit Exchange)');
          addLog('>  |_ BGP Route Selected: ASN 15169');
          addLog('>  |_ Latency: 14.8ms');
        }
        break;
      case 'INTERNET_TO_SERVER':
        addLog(`> Hop ${3 + hops}: ${failedPath ? '198.51.100.2 (Backup DC Ingress)' : '198.51.100.1 (Data Center Ingress)'}`);
        addLog('>  |_ Latency: 28.3ms');
        break;
      case 'SERVER_TO_DESTINATION':
        addLog(`> Hop ${4 + hops}: 198.51.100.42 (Target Server)`);
        addLog('>  |_ Handshake SYN-ACK received.');
        break;
      case 'DELIVERED':
        addLog('> TRACEROUTE COMPLETE. 0% packet loss.');
        break;
    }
  }, [state, isRunning, hops, failedPath]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="w-full mt-6 rounded-xl overflow-hidden border border-[rgba(255,255,255,0.1)] bg-transparent"
    >
      <div className="bg-[#0E121E] px-4 py-2 flex items-center gap-2 border-b border-[rgba(255,255,255,0.05)]">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#FF5C5C]/80" />
          <div className="w-3 h-3 rounded-full bg-[#F59E0B]/80" />
          <div className="w-3 h-3 rounded-full bg-[#2DD4BF]/80" />
        </div>
        <span className="text-xs text-[#A5B4FC] font-mono ml-2 opacity-60">sys_traceroute.sh (simulated)</span>
      </div>
      
      <div ref={containerRef} className="p-4 h-48 overflow-y-auto font-mono text-[11px] leading-relaxed text-[#2DD4BF] custom-scrollbar scroll-smooth">
        {logs.map((log, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, x: -5 }} 
            animate={{ opacity: 1, x: 0 }}
            className={log.includes('COMPLETE') || log.includes('READY') ? 'text-[#FFFFFF] font-bold mt-2' : 'opacity-80'}
          >
            {log}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
