import React, { useState, useEffect } from 'react'
import ChaosPopup from '../components/ChaosPopup'
import ChaosNotifications from '../components/ChaosNotifications'
import DecorativeElements from '../components/DecorativeElements'
import FakeLoadingScreen from '../components/FakeLoadingScreen'
import OrderCompletedPopup from '../components/OrderCompletedPopup'
import './styles/delivery.css'
import './styles/chaos.css'

export default function Delivery({ setCurrentPage }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    tribe: '',
    deliveryTime: 'asap',
  })

  const [submitted, setSubmitted] = useState(false)
  const [showPopup, setShowPopup] = useState(false)
  const [showLoading, setShowLoading] = useState(false)
  const [showOrderPopup, setShowOrderPopup] = useState(false)
  const [buttonPosition, setButtonPosition] = useState({ x: 0, y: 0 })
  const [formStep, setFormStep] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleMouseEnter = () => {
    setButtonPosition({
      x: (Math.random() - 0.5) * 300,
      y: (Math.random() - 0.5) * 300
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formStep < 2) {
      setFormStep(formStep + 1)
    } else if (formData.name && formData.phone && formData.address) {
      setShowLoading(true)
      setTimeout(() => {
        setSubmitted(true)
        setShowLoading(false)
        setShowOrderPopup(true)
      }, 5000)
    } else {
      alert('Please fill all fields!')
    }
  }

  return (
    <div className="delivery-container stone-age-bg">
      <ChaosNotifications />
      <DecorativeElements />
      {showPopup && <ChaosPopup onClose={() => setShowPopup(false)} />}
      {showLoading && <FakeLoadingScreen />}
      {showOrderPopup && (
        <OrderCompletedPopup
          onViewStatus={() => {
            setShowOrderPopup(false)
            setCurrentPage('home')
          }}
          onDismiss={() => {
            setShowOrderPopup(false)
            setCurrentPage('home')
          }}
        />
      )}

      <header className="delivery-header">
        <h1>🚶 DELIVERY INFO 🚶</h1>
        <p>Tell us where to send your feast!</p>
      </header>

      <nav className="stone-nav">
        <button className="stone-btn" onClick={() => setCurrentPage('home')}>🏠 Home</button>
        <button className="stone-btn" onClick={() => setCurrentPage('menu')}>🍖 Menu</button>
        <button className="stone-btn" onClick={() => setCurrentPage('delivery')}>🚶 Delivery</button>
      </nav>

      <main className="delivery-main">
        {!submitted ? (
          <form className="delivery-form" onSubmit={handleSubmit}>
            <div className="form-step-indicator">
              Step {formStep + 1}/3
            </div>

            {formStep === 0 && (
              <>
                <div className="form-group">
                  <label>👤 Your Name:</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>📞 Phone Number:</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="10-digit number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="fake-ad" onClick={() => setShowPopup(true)}>
                  🎁 FREE DINOSAUR PLUSHIE WITH EVERY ORDER! (Supply: 0) 🎁
                </div>
              </>
            )}

            {formStep === 1 && (
              <>
                <div className="form-group">
                  <label>🏕️ Delivery Address:</label>
                  <textarea
                    name="address"
                    placeholder="Your cave/hut location"
                    value={formData.address}
                    onChange={handleChange}
                    rows="4"
                    required
                  ></textarea>
                </div>

                <div className="form-group">
                  <label>🪨 Your Tribe Name:</label>
                  <input
                    type="text"
                    name="tribe"
                    placeholder="e.g., Fire Makers, Stone Workers"
                    value={formData.tribe}
                    onChange={handleChange}
                  />
                </div>
              </>
            )}

            {formStep === 2 && (
              <>
                <div className="form-group">
                  <label>⏰ Delivery Time:</label>
                  <select name="deliveryTime" value={formData.deliveryTime} onChange={handleChange}>
                    <option value="asap">As Soon As Possible (ASAP)</option>
                    <option value="morning">Morning Hunt (6-10 AM)</option>
                    <option value="noon">Noon Feast (12-2 PM)</option>
                    <option value="evening">Evening Gathering (4-6 PM)</option>
                  </select>
                </div>

                <div className="review-box">
                  <h4>📋 Review Your Order:</h4>
                  <p>Name: {formData.name}</p>
                  <p>Phone: {formData.phone}</p>
                  <p>Delivery Time: {formData.deliveryTime}</p>
                </div>
              </>
            )}

            <button 
              type="submit" 
              className="moving-btn submit-btn"
              onMouseEnter={handleMouseEnter}
              style={{
                transform: `translate(${buttonPosition.x}px, ${buttonPosition.y}px)`,
                transition: 'transform 0.2s ease-out'
              }}
            >
              {formStep === 2 ? '🔥 SEND ORDER 🔥' : 'NEXT →'}
            </button>

            {formStep > 0 && (
              <button 
                type="button" 
                className="back-btn"
                onClick={() => setFormStep(formStep - 1)}
              >
                ← BACK
              </button>
            )}
          </form>
        ) : (
          <div className="success-message">
            <h2>✅ Order Confirmed! ✅</h2>
            <p>Your prehistoric meal is being prepared!</p>
            <div className="loading-animation">
              <span>🔥</span>
              <span>🍖</span>
              <span>🔥</span>
            </div>
          </div>
        )}

        <section className="delivery-info">
          <h3>🚶 Delivery Options 🚶</h3>
          <div className="options">
            <div className="option">
              <div className="option-icon">🚶</div>
              <h4>Caveman Runner</h4>
              <p>45 mins - Free</p>
            </div>
            <div className="option">
              <div className="option-icon">🦣</div>
              <h4>Mammoth Rider</h4>
              <p>30 mins - ₹50</p>
            </div>
            <div className="option">
              <div className="option-icon">🦅</div>
              <h4>Eagle Flight</h4>
              <p>15 mins - ₹200</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="stone-footer">
        <p>&copy; 2026 Stone Age Feast | We might lose your order | Delivery not guaranteed</p>
      </footer>
    </div>
  )
}
