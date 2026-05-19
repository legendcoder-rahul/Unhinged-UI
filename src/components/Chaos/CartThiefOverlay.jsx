import { motion, AnimatePresence } from 'framer-motion';

export default function CartThiefOverlay({ thief }) {
  return (
    <AnimatePresence>
      {thief && (
        <>
          {/* Running thief animation */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: ['-10%', '110%'], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 2.5, ease: 'easeInOut' }}
            className="fixed bottom-20 z-[9000] text-5xl pointer-events-none"
            style={{ left: 0 }}
          >
            🏃‍♂️💨
            <span className="text-2xl ml-1">{thief.name ? '🍕' : '📦'}</span>
          </motion.div>
          {/* Stolen notification */}
          <motion.div
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -60, opacity: 0 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-[9001] bg-red-600 text-white px-6 py-3 rounded-xl shadow-2xl font-bold text-sm flex items-center gap-2"
          >
            🚨 1 item stolen by delivery goblins! ({thief.name})
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
