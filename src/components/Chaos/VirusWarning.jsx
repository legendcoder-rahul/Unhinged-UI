import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function VirusWarning() {
  const [visible, setVisible] = useState(false);

  const WARNINGS = [
    "⚠️ WARNING: Your paneer tikka may contain Windows 11.",
    "🚨 CRITICAL: Your biryani has been infected with JavaScript.",
    "⛔ ALERT: We detected 47 samosas trying to access your webcam.",
    "🦠 VIRUS FOUND: burger.exe is not responding.",
    "💀 Your delivery is possessed. Call an exorcist.",
    "🔴 DANGER: Your naan has exceeded the recommended width.",
  ];

  const [msg, setMsg] = useState(WARNINGS[0]);

  useEffect(() => {
    const id = setInterval(() => {
      setMsg(WARNINGS[Math.floor(Math.random() * WARNINGS.length)]);
      setVisible(true);
      setTimeout(() => setVisible(false), 6000);
    }, 25000 + Math.random() * 20000);
    return () => clearInterval(id);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.5, opacity: 0 }}
          className="fixed inset-0 z-[9500] flex items-center justify-center pointer-events-none"
        >
          <div className="pointer-events-auto bg-red-900 text-white p-8 rounded-2xl shadow-2xl border-4 border-red-500 max-w-md text-center relative animate-pulse">
            <button
              onClick={() => setVisible(false)}
              className="absolute top-1 right-2 text-red-300 hover:text-white"
              style={{ fontSize: '8px' }}
            >✕</button>
            <p className="text-3xl mb-3">🚨</p>
            <p className="text-lg font-black mb-2">SYSTEM ALERT</p>
            <p className="text-sm font-medium">{msg}</p>
            <button
              onClick={() => setVisible(false)}
              className="mt-4 px-6 py-2 bg-red-600 rounded-full text-sm font-bold hover:bg-red-500 transition-all"
            >I Accept the Risk</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
