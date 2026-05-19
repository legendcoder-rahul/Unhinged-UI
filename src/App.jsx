import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import Cart from './pages/Cart/Cart';
import Checkout from './pages/Checkout/Checkout';

// Chaos Imports
import CookieConsent from './components/Chaos/CookieConsent';
import FakeNotification from './components/Chaos/FakeNotification';
import VirusWarning from './components/Chaos/VirusWarning';
import TsunamiWave from './components/Chaos/TsunamiWave';
import { useRageCursor, useFakeNotifications, useTsunami } from './hooks/useChaos';

function App() {
  useRageCursor();
  const notif = useFakeNotifications();
  const { active: tsunamiActive } = useTsunami();

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
      
      {/* Global Chaos Elements */}
      <CookieConsent />
      <FakeNotification message={notif} />
      <VirusWarning />
      <TsunamiWave active={tsunamiActive} />
    </>
  );
}

export default App;
