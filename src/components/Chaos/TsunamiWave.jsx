import { motion, AnimatePresence } from 'framer-motion';

export default function TsunamiWave({ active }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ x: '-100vw' }}
          animate={{ x: '100vw' }}
          transition={{ duration: 3, ease: 'linear' }}
          className="fixed top-0 bottom-0 w-[200vw] z-[9998] pointer-events-none opacity-80"
          style={{
            background: 'linear-gradient(90deg, rgba(28,163,236,0) 0%, rgba(28,163,236,0.8) 50%, rgba(10,105,163,1) 100%)',
            borderRight: '20px solid rgba(255,255,255,0.8)',
            boxShadow: '20px 0 50px rgba(0,0,0,0.5)',
          }}
        >
          {/* Add some wave styling */}
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-white/30 blur-xl" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
