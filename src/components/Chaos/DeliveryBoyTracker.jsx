import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function DeliveryBoyTracker() {
  const [pos, setPos] = useState({ x: 10, y: 10 });
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setPos(prev => {
        // move randomly, sometimes backwards
        const dx = (Math.random() - 0.3) * 40; // 30% chance to go backward (left)
        const dy = (Math.random() - 0.5) * 40;
        
        let newX = prev.x + dx;
        let newY = prev.y + dy;
        
        // keep within bounds (roughly 0-80%)
        if (newX < 0) newX = 0;
        if (newX > 80) newX = 80;
        if (newY < 0) newY = 0;
        if (newY > 80) newY = 80;

        // Calculate rotation based on direction
        const angle = Math.atan2(dy, dx) * (180 / Math.PI);
        setRotation(angle);

        return { x: newX, y: newY };
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative w-full h-40 bg-gray-200 rounded-lg overflow-hidden border-2 border-gray-300 mt-4 mb-4">
      {/* Fake Map Background */}
      <div 
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, #ffffff 0%, #e5e7eb 100%)',
          backgroundSize: '20px 20px',
          backgroundPosition: '0 0, 10px 10px'
        }}
      >
        {/* Fake roads */}
        <div className="absolute top-1/2 left-0 w-full h-2 bg-gray-400"></div>
        <div className="absolute top-0 left-1/3 w-2 h-full bg-gray-400"></div>
        <div className="absolute top-1/4 left-2/3 w-2 h-full bg-gray-400 transform rotate-45"></div>
      </div>
      
      {/* Restaurant Marker */}
      <div className="absolute top-4 left-4 text-2xl" title="Restaurant">🏪</div>
      
      {/* Home Marker */}
      <div className="absolute bottom-4 right-4 text-2xl" title="Home">🏠</div>

      {/* Delivery Boy */}
      <motion.div
        animate={{ 
          left: `${pos.x}%`, 
          top: `${pos.y}%`,
          rotate: rotation
        }}
        transition={{ type: 'spring', damping: 15, stiffness: 50 }}
        className="absolute text-3xl z-10"
        style={{ transformOrigin: 'center' }}
      >
        🛵
      </motion.div>
      <div className="absolute bottom-1 left-1 text-[10px] text-gray-500 font-mono bg-white/80 px-1 rounded">GPS Signal: Weak</div>
    </div>
  );
}
