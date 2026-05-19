import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const MESSAGES = [
  "Finding nearest chef…",
  "Negotiating with cows…",
  "Convincing delivery boy to work…",
  "Bribing traffic signals…",
  "Teaching AI to cook…",
  "Downloading more RAM for the oven…",
  "Asking the paneer for consent…",
  "Calibrating spice levels…",
  "Warming up the chaos engine…",
];

export default function FakeLoading({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [msgIndex, setMsgIndex] = useState(0);
  const [frozen, setFrozen] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setMsgIndex(prev => (prev + 1) % MESSAGES.length);
    }, 2000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (frozen) {
      const id = setTimeout(() => {
        setProgress(100);
        setTimeout(() => onComplete?.(), 500);
      }, 8000);
      return () => clearTimeout(id);
    }
    const id = setInterval(() => {
      setProgress(prev => {
        if (prev >= 99) {
          setFrozen(true);
          clearInterval(id);
          return 99;
        }
        return prev + Math.random() * 8;
      });
    }, 300);
    return () => clearInterval(id);
  }, [frozen, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9800] bg-black/80 backdrop-blur-sm flex items-center justify-center"
    >
      <div className="bg-white rounded-3xl p-10 max-w-sm w-full text-center shadow-2xl">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
          className="text-5xl mb-6 inline-block"
        >🍳</motion.div>
        <p className="text-lg font-bold text-gray-800 mb-2">{MESSAGES[msgIndex]}</p>
        <div className="w-full bg-gray-200 rounded-full h-3 mb-3 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, #E8430A, #FF6B35)' }}
            animate={{ width: `${Math.min(progress, 100)}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <p className="text-sm text-gray-500 font-mono">
          {Math.min(Math.floor(progress), 100)}%
          {frozen && progress < 100 && <span className="animate-pulse ml-2 text-red-500">stuck…</span>}
        </p>
      </div>
    </motion.div>
  );
}
