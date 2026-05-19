import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CookieConsent() {
  const [popups, setPopups] = useState([{ id: 1, x: 0, y: 0 }]);
  const [dismissed, setDismissed] = useState(false);
  const [acceptPos, setAcceptPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  // Accept button follows cursor lazily
  useEffect(() => {
    const handler = (e) => {
      setAcceptPos(prev => ({
        x: prev.x + (e.clientX - prev.x) * 0.03,
        y: prev.y + (e.clientY - prev.y) * 0.03,
      }));
    };
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, []);

  const rejectCookies = () => {
    // Spawn more popups on reject
    const newPopups = Array.from({ length: 3 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 300 - 150,
      y: Math.random() * 200 - 100,
    }));
    setPopups(prev => [...prev, ...newPopups].slice(0, 12)); // cap at 12
  };

  if (dismissed) return null;

  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none" ref={containerRef}>
      <AnimatePresence>
        {popups.map((popup, i) => (
          <motion.div
            key={popup.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            style={{ left: `calc(50% + ${popup.x}px)`, bottom: `calc(10% + ${popup.y}px)` }}
            className="pointer-events-auto absolute bg-white rounded-2xl shadow-2xl border border-gray-200 p-6 max-w-sm"
          >
            <button
              onClick={() => {
                setPopups(prev => prev.filter(p => p.id !== popup.id));
                if (popups.length <= 1) setDismissed(true);
              }}
              className="absolute top-1 right-1 text-gray-400 hover:text-red-500"
              style={{ fontSize: i > 0 ? '6px' : '12px', width: i > 0 ? '12px' : '20px', height: i > 0 ? '12px' : '20px' }}
            >✕</button>
            <p className="text-sm font-semibold mb-1">🍪 Cookie Consent</p>
            <p className="text-xs text-gray-500 mb-3">
              {i === 0
                ? "We use cookies, tracking pixels, soul extractors, and dark magic to enhance your experience."
                : i < 3
                  ? "Our cookies are handmade 🥺 Please accept them..."
                  : "You're making the cookies cry. 😢"}
            </p>
            <div className="flex gap-2">
              <motion.button
                animate={{ x: acceptPos.x * 0.05, y: acceptPos.y * 0.05 }}
                onClick={() => setDismissed(true)}
                className="px-4 py-2 bg-orange-500 text-white rounded-full text-xs font-bold hover:bg-orange-600 transition-all"
              >Accept All</motion.button>
              <button
                onClick={rejectCookies}
                className="px-4 py-2 border border-gray-300 rounded-full text-xs font-semibold text-gray-500 hover:border-red-400 hover:text-red-500 transition-all"
              >Reject All</button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
