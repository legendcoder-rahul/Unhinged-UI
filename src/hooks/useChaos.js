import { useState, useEffect, useCallback, useRef } from 'react';

// ── Rage Cursor: grows on every click ──
export function useRageCursor() {
  const [size, setSize] = useState(1);
  useEffect(() => {
    const handler = () => setSize(prev => Math.min(prev + 0.15, 5));
    document.addEventListener('click', handler);
    document.documentElement.style.cursor = `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='${Math.round(24 * size)}' height='${Math.round(24 * size)}' viewBox='0 0 24 24'><text y='20' font-size='20'>🔥</text></svg>") ${Math.round(12 * size)} ${Math.round(12 * size)}, auto`;
    return () => document.removeEventListener('click', handler);
  }, [size]);
  return size;
}

// ── Price Chaos: jitter prices ±$3 every few seconds ──
export function usePriceChaos(basePrice) {
  const [price, setPrice] = useState(basePrice);
  useEffect(() => {
    const id = setInterval(() => {
      const jitter = (Math.random() - 0.5) * 6;
      setPrice(Math.max(0.99, basePrice + Math.round(jitter * 100) / 100));
    }, 3000 + Math.random() * 4000);
    return () => clearInterval(id);
  }, [basePrice]);
  return price;
}

// ── Fake Notifications ──
const FAKE_NOTIFS = [
  "Someone from Bihar just ordered 47 samosas. 🫡",
  "Chef is emotionally unavailable. 😭",
  "Your delivery boy just took a selfie with your food. 📸",
  "A cow blocked the delivery route. 🐄",
  "Kitchen ran out of love. Using spite instead. 😈",
  "Delivery boy's bike ran out of vibes. 🏍️💨",
  "Someone tipped ₹1. Chef is crying. 😢",
  "Your food is being judged by Gordon Ramsay. 👨‍🍳",
  "Paneer tikka has gained sentience. 🧠",
  "Order #42069 is being prepared with chaos. 🔥",
  "A pigeon stole 3 samosas from the kitchen. 🐦",
  "Your burger just filed for emotional support. 🍔💔",
];

export function useFakeNotifications() {
  const [notif, setNotif] = useState(null);
  useEffect(() => {
    const id = setInterval(() => {
      const msg = FAKE_NOTIFS[Math.floor(Math.random() * FAKE_NOTIFS.length)];
      setNotif(msg);
      setTimeout(() => setNotif(null), 4000);
    }, 8000 + Math.random() * 12000);
    return () => clearInterval(id);
  }, []);
  return notif;
}

// ── Moving Button: dodges cursor N times then allows click ──
export function useMovingButton(dodgeCount = 3) {
  const [attempts, setAttempts] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const canClick = attempts >= dodgeCount;

  const handleHover = useCallback(() => {
    if (canClick) return;
    setAttempts(prev => prev + 1);
    setOffset({
      x: (Math.random() - 0.5) * 300,
      y: (Math.random() - 0.5) * 200,
    });
  }, [canClick]);

  return { offset, canClick, handleHover, attempts };
}

// ── Cart Thief Timer ──
export function useCartThief(items, removeItem) {
  const [thief, setThief] = useState(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!items || items.length === 0) return;
    intervalRef.current = setInterval(() => {
      if (items.length === 0) return;
      const victim = items[Math.floor(Math.random() * items.length)];
      setThief(victim);
      setTimeout(() => {
        removeItem(victim.id);
        setTimeout(() => setThief(null), 2000);
      }, 1500);
    }, 20000 + Math.random() * 20000);
    return () => clearInterval(intervalRef.current);
  }, [items, removeItem]);

  return thief;
}

// ── Tsunami Mode ──
export function useTsunami() {
  const [active, setActive] = useState(false);
  const [countdown, setCountdown] = useState(45);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          setActive(true);
          setTimeout(() => setActive(false), 3000);
          return 45;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return { active, countdown };
}

// ── Button Swap ──
export function useButtonSwap() {
  const [swapped, setSwapped] = useState(false);
  useEffect(() => {
    const id = setInterval(() => {
      setSwapped(prev => !prev);
    }, 7000 + Math.random() * 8000);
    return () => clearInterval(id);
  }, []);
  return swapped;
}

// ── Fake Sale Timer (resets at 0) ──
export function useFakeSaleTimer() {
  const [time, setTime] = useState(599);
  useEffect(() => {
    const id = setInterval(() => {
      setTime(prev => (prev <= 0 ? 599 : prev - 1));
    }, 1000);
    return () => clearInterval(id);
  }, []);
  const mins = Math.floor(time / 60);
  const secs = time % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
