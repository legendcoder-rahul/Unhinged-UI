import { useEffect } from 'react';
import { motion } from 'framer-motion';

export default function SuccessConfetti({ onReset }) {
  useEffect(() => {
    // Play an airhorn sound if possible, but browsers usually block autoplay without interaction.
    // For this, we'll assume the user just clicked "Place Order" so audio context might be active.
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(150, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.5, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1);
      osc.start();
      osc.stop(ctx.currentTime + 1);
    } catch (e) {
      console.log("Audio not supported or blocked.");
    }
  }, []);

  const confettiPieces = Array.from({ length: 150 });

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black/90 text-white overflow-hidden pointer-events-auto">
      {/* Confetti particles */}
      {confettiPieces.map((_, i) => (
        <motion.div
          key={i}
          initial={{
            x: '50vw',
            y: '50vh',
            scale: 0,
            opacity: 1
          }}
          animate={{
            x: `${Math.random() * 100}vw`,
            y: `${Math.random() * 100}vh`,
            scale: Math.random() * 2 + 0.5,
            opacity: [1, 1, 0],
            rotate: Math.random() * 360
          }}
          transition={{
            duration: Math.random() * 2 + 1,
            ease: 'easeOut',
          }}
          className="absolute w-3 h-3 rounded-sm"
          style={{
            backgroundColor: `hsl(${Math.random() * 360}, 100%, 50%)`,
          }}
        />
      ))}
      
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', damping: 10, stiffness: 50 }}
        className="text-center z-10"
      >
        <p className="text-8xl mb-6">🎉</p>
        <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 mb-4 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
          ORDER SUCCESSFUL!
        </h1>
        <p className="text-2xl font-bold mb-8 uppercase animate-pulse">
          YOU SURVIVED THE CHECKOUT.
        </p>
        <button
          onClick={onReset}
          className="px-8 py-4 bg-white text-black font-black rounded-full text-xl hover:scale-110 transition-transform"
        >
          Do It Again? 😈
        </button>
      </motion.div>
    </div>
  );
}
