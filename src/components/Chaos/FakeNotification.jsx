import { motion, AnimatePresence } from 'framer-motion';

export default function FakeNotification({ message }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          className="fixed bottom-6 right-6 z-[8000] bg-white border border-gray-200 shadow-2xl rounded-xl px-5 py-4 max-w-xs"
        >
          <p className="text-xs font-bold text-gray-800 mb-1">📢 Live Update</p>
          <p className="text-xs text-gray-500">{message}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
