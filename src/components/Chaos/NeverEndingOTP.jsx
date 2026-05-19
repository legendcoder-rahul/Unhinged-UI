import { useState } from 'react';
import { motion } from 'framer-motion';

export default function NeverEndingOTP({ onPass }) {
  const [otp, setOtp] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [msg, setMsg] = useState('');

  const RESPONSES = [
    "Almost correct. Try again. 🤏",
    "So close! Yet so far. 😔",
    "That's the OTP from your parallel universe. 🌀",
    "The OTP has expired. New one sent to your fax machine. 📠",
    "Nice try. The real OTP was the friends we made along the way. 💕",
  ];

  const verify = () => {
    setAttempt(prev => prev + 1);
    if (attempt >= 4) {
      setMsg("Fine. We'll let you in. Our system is tired too. 😴");
      setTimeout(() => onPass?.(), 1500);
    } else {
      setMsg(RESPONSES[attempt]);
    }
    setOtp('');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[9600] bg-black/60 backdrop-blur-sm flex items-center justify-center"
    >
      <div className="bg-white rounded-2xl p-6 max-w-xs w-full shadow-2xl text-center">
        <p className="text-3xl mb-3">📱</p>
        <p className="text-sm font-bold text-gray-800 mb-1">OTP Verification</p>
        <p className="text-xs text-gray-500 mb-4">Enter the 6-digit code sent to your toaster.</p>
        <input
          type="text"
          maxLength={6}
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
          placeholder="• • • • • •"
          className="w-full text-center text-2xl tracking-widest border-2 border-gray-200 rounded-lg py-3 mb-3 focus:border-orange-500 outline-none font-mono"
        />
        {msg && <p className="text-xs text-red-500 font-semibold mb-3">{msg}</p>}
        <button
          onClick={verify}
          className="w-full py-2 bg-orange-500 text-white rounded-lg font-bold text-sm hover:bg-orange-600 transition-all"
        >Verify OTP</button>
        <p className="text-[10px] text-gray-400 mt-2">Attempt {attempt + 1}/∞</p>
      </div>
    </motion.div>
  );
}
