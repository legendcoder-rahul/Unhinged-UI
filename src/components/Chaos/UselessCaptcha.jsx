import { useState } from 'react';
import { motion } from 'framer-motion';

const GRID_IMAGES = ['😢','😤','💀','😭','🤬','😱','🥺','😰','😩'];

export default function UselessCaptcha({ onPass }) {
  const [selected, setSelected] = useState([]);
  const [attempt, setAttempt] = useState(0);
  const [msg, setMsg] = useState('');

  const toggle = (i) => {
    setSelected(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]);
  };

  const verify = () => {
    setAttempt(prev => prev + 1);
    if (attempt >= 2) {
      setMsg('Fine. You pass. Barely. 😒');
      setTimeout(() => onPass?.(), 1500);
    } else {
      setMsg(attempt === 0
        ? 'Wrong. You clearly lack emotional intelligence. 🧠'
        : 'Almost. But not quite. Story of your life. 💔');
      setSelected([]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed inset-0 z-[9700] bg-black/60 backdrop-blur-sm flex items-center justify-center"
    >
      <div className="bg-white rounded-2xl p-6 max-w-xs w-full shadow-2xl">
        <div className="bg-blue-600 text-white px-4 py-3 rounded-t-xl -mt-6 -mx-6 mb-4 text-center">
          <p className="text-xs font-bold">🔒 Select all images containing</p>
          <p className="text-lg font-black">emotional damage</p>
        </div>
        <div className="grid grid-cols-3 gap-2 mb-4">
          {GRID_IMAGES.map((emoji, i) => (
            <button
              key={i}
              onClick={() => toggle(i)}
              className={`text-3xl p-3 rounded-lg border-2 transition-all ${
                selected.includes(i)
                  ? 'border-blue-500 bg-blue-50 scale-95'
                  : 'border-gray-200 hover:border-gray-400'
              }`}
            >{emoji}</button>
          ))}
        </div>
        {msg && <p className="text-xs text-center text-red-500 font-semibold mb-2">{msg}</p>}
        <button
          onClick={verify}
          className="w-full py-2 bg-blue-600 text-white rounded-lg font-bold text-sm hover:bg-blue-700 transition-all"
        >Verify</button>
        <p className="text-[10px] text-gray-400 text-center mt-2">Attempts: {attempt}</p>
      </div>
    </motion.div>
  );
}
