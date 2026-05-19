import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import OrderSummary from '../../components/OrderSummary/OrderSummary';
import Footer from '../../components/Footer/Footer';
import { checkoutItems } from '../../data/data';

import { useMovingButton, useFakeSaleTimer, useButtonSwap } from '../../hooks/useChaos';
import UselessCaptcha from '../../components/Chaos/UselessCaptcha';
import NeverEndingOTP from '../../components/Chaos/NeverEndingOTP';
import FakeLoading from '../../components/Chaos/FakeLoading';
import SuccessConfetti from '../../components/Chaos/SuccessConfetti';
import DeliveryBoyTracker from '../../components/Chaos/DeliveryBoyTracker';

const Checkout = () => {
  const [step, setStep] = useState('form'); // form | captcha | otp | loading | success
  
  const { offset, canClick, handleHover } = useMovingButton(3);
  const fakeTimer = useFakeSaleTimer();
  const swapped = useButtonSwap();
  const [addressType, setAddressType] = useState('home');
  const [deliveryType, setDeliveryType] = useState('standard');
  const [paymentMethod, setPaymentMethod] = useState('card');

  const subtotal = checkoutItems.reduce((sum, item) => sum + item.price, 0);
  const deliveryFee = 2.99;
  const taxes = 3.45;
  const total = subtotal + deliveryFee + taxes;

  return (
    <>
      {/* Secure Checkout Header */}
      <div className="secure-header">
        <Link to="/" className="nav-logo">🍴 HungerRelief</Link>
        <span className="secure-badge">🔒 Secure Checkout</span>
      </div>

      <div className="checkout-page">
        <h1>Checkout</h1>
        <div className="checkout-layout">
          <div>
            {/* Delivery Address */}
            <div className="checkout-section" id="delivery-address-section">
              <div className="checkout-section-header">
                <h2>📍 Delivery Address</h2>
                <span className="change-btn" id="change-address-btn">Change</span>
              </div>
              <div className="map-placeholder">
                <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #f0e6d2 0%, #e8d5b7 50%, #d4c4a0 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>
                  📍
                </div>
              </div>
              <div className="address-type">
                <button className={addressType === 'home' ? 'active' : ''} onClick={() => setAddressType('home')} id="address-home-btn">🏠 Home</button>
                <button className={addressType === 'work' ? 'active' : ''} onClick={() => setAddressType('work')} id="address-work-btn">🏢 Work</button>
              </div>
              <div className="form-group">
                <label>Street Address</label>
                <input type="text" defaultValue="123 Flavor Street, Apt 4B" id="street-address" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Delivery Instructions (Optional)</label>
                  <input type="text" placeholder="e.g. Leave at door" id="delivery-instructions" />
                </div>
                <div className="form-group">
                  <label>Contact Number</label>
                  <input type="text" defaultValue="+1 (555) 123-4567" id="contact-number" />
                </div>
              </div>
            </div>

            {/* Delivery Time */}
            <div className="checkout-section" id="delivery-time-section">
              <div className="checkout-section-header">
                <h2>🕐 Delivery Time</h2>
              </div>
              <div className="delivery-options">
                <div className={`delivery-option ${deliveryType === 'standard' ? 'active' : ''}`} onClick={() => setDeliveryType('standard')} id="delivery-standard">
                  <span className="opt-icon">⚡</span>
                  <div className="opt-info">
                    <h4>Standard (ASAP)</h4>
                    <p>30-45 mins</p>
                  </div>
                  <div className="opt-radio"></div>
                </div>
                <div className={`delivery-option ${deliveryType === 'scheduled' ? 'active' : ''}`} onClick={() => setDeliveryType('scheduled')} id="delivery-scheduled">
                  <span className="opt-icon">📅</span>
                  <div className="opt-info">
                    <h4>Schedule for Later</h4>
                    <p>Choose time</p>
                  </div>
                  <div className="opt-radio"></div>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="checkout-section" id="payment-section">
              <div className="checkout-section-header">
                <h2>💳 Payment Method</h2>
              </div>
              <div className="payment-methods">
                <div className={`payment-option ${paymentMethod === 'card' ? 'active' : ''}`} onClick={() => setPaymentMethod('card')} id="payment-card">
                  <div className="payment-header">
                    <div className="pay-icon">💳</div>
                    <span>Credit or Debit Card</span>
                    <div className="pay-radio"></div>
                  </div>
                  {paymentMethod === 'card' && (
                    <div className="card-fields">
                      <input type="text" placeholder="Card Number" id="card-number" />
                      <div className="card-row">
                        <input type="text" placeholder="MM/YY" id="card-expiry" />
                        <input type="text" placeholder="CVC" id="card-cvc" />
                      </div>
                    </div>
                  )}
                </div>
                <div className={`payment-option ${paymentMethod === 'upi' ? 'active' : ''}`} onClick={() => setPaymentMethod('upi')} id="payment-upi">
                  <div className="payment-header">
                    <div className="pay-icon">UPI</div>
                    <span>UPI Options</span>
                    <div className="pay-radio"></div>
                  </div>
                </div>
                <div className={`payment-option ${paymentMethod === 'wallet' ? 'active' : ''}`} onClick={() => setPaymentMethod('wallet')} id="payment-wallet">
                  <div className="payment-header">
                    <div className="pay-icon">👛</div>
                    <span>Digital Wallet</span>
                    <div className="pay-radio"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <OrderSummary 
            subtotal={subtotal} 
            deliveryFee={deliveryFee} 
            taxes={taxes} 
            total={total} 
            type="checkout"
            customButton={
              <div className={`flex flex-col gap-2 mt-4 ${swapped ? 'flex-col-reverse' : ''}`}>
                <motion.button
                  animate={{ x: offset.x, y: offset.y }}
                  onMouseEnter={handleHover}
                  onClick={() => canClick && setStep('captcha')}
                  className="w-full py-4 bg-orange-500 text-white rounded-full font-bold text-lg shadow-lg hover:bg-orange-600 transition-colors z-50 relative"
                  style={{ cursor: canClick ? 'pointer' : 'default' }}
                >
                  Place Order →
                </motion.button>
                <Link to="/cart">
                  <button className="w-full py-3 bg-gray-200 text-gray-700 rounded-full font-bold hover:bg-gray-300 transition-colors">
                    Cancel Order
                  </button>
                </Link>
                <p className="text-center text-xs text-red-500 font-bold mt-2 animate-pulse">
                  ⚠️ Price expires in {fakeTimer}!
                </p>
              </div>
            }
          >
            <DeliveryBoyTracker />
            <div className="checkout-restaurant">
              <img src="/images/restaurant.png" alt="The Rustic Kitchen" />
              <div>
                <h4>The Rustic Kitchen</h4>
                <p>Downtown Delivery</p>
              </div>
            </div>
            {checkoutItems.map(item => (
              <div className="checkout-order-item" key={item.id}>
                <span className="item-qty">{item.quantity}x</span>
                <div className="item-info">
                  <h4>{item.name}</h4>
                  {item.description && <p>{item.description}</p>}
                </div>
                <span className="item-price">${item.price.toFixed(2)}</span>
              </div>
            ))}
          </OrderSummary>
        </div>
      </div>

      {step === 'captcha' && <UselessCaptcha onPass={() => setStep('otp')} />}
      {step === 'otp' && <NeverEndingOTP onPass={() => setStep('loading')} />}
      {step === 'loading' && <FakeLoading onComplete={() => setStep('success')} />}
      {step === 'success' && <SuccessConfetti onReset={() => setStep('form')} />}

      {/* Simple Footer */}
      <footer className="footer" id="checkout-footer">
        <div className="footer-bottom" style={{ borderTop: 'none' }}>
          <div>
            <h3 style={{ color: 'var(--primary)', fontWeight: 800, marginBottom: 4 }}>🍴 HungerRelief</h3>
            <p style={{ fontSize: '.75rem', color: 'var(--gray-500)' }}>© 2024 HungerRelief. All flavors reserved.<br />Delivering happiness right to your doorstep.</p>
          </div>
          <div style={{ display: 'flex', gap: 24, fontSize: '.8rem', color: 'var(--gray-500)' }}>
            <div>
              <strong style={{ color: 'var(--dark)', display: 'block', marginBottom: 8 }}>Company</strong>
              <a href="#" style={{ display: 'block', marginBottom: 4, color: 'var(--gray-500)' }}>About Us</a>
              <a href="#" style={{ color: 'var(--gray-500)' }}>Partner with Us</a>
            </div>
            <div>
              <strong style={{ color: 'var(--dark)', display: 'block', marginBottom: 8 }}>Legal & Contact</strong>
              <a href="#" style={{ display: 'block', marginBottom: 4, color: 'var(--gray-500)' }}>Terms & Conditions</a>
              <a href="#" style={{ color: 'var(--gray-500)' }}>Newsletter</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Checkout;
