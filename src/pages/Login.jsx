import React, { useState, useEffect } from 'react'
import ChaosPopup from '../components/ChaosPopup'
import DecorativeElements from '../components/DecorativeElements'
import FakeLoadingScreen from '../components/FakeLoadingScreen'
import ChaosCaptcha from '../components/ChaosCaptcha'
import ChaosNotifications from '../components/ChaosNotifications'
import './styles/login.css'
import './styles/chaos.css'

const Login = ({ setCurrentPage }) => {
  const [showPopup, setShowPopup] = useState(false)
  const [showLoading, setShowLoading] = useState(false)
  const [showCaptcha, setShowCaptcha] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [formStep, setFormStep] = useState(0)
  const [attempts, setAttempts] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  const passwordRules = [
    '✓ At least 8 characters',
    '✓ One uppercase letter',
    '✓ One number',
    '✓ One emoji',
    '✓ Must contain the word "dinosaur"',
    '✓ Must not contain the word "password"',
  ]

  const handleEmailSubmit = () => {
    if (email.includes('@')) {
      setFormStep(1)
      setTimeout(() => {
        setShowPopup(true)
      }, 1000)
    } else {
      alert('❌ Please enter a valid email')
    }
  }

  const handlePasswordSubmit = () => {
    if (password.length < 8) {
      alert('❌ Password too short!')
      return
    }
    if (!/[A-Z]/.test(password)) {
      alert('❌ Add uppercase!')
      return
    }
    if (!/[0-9]/.test(password)) {
      alert('❌ Add a number!')
      return
    }
    if (!password.includes('dinosaur')) {
      alert('❌ Where is the DINOSAUR?')
      return
    }

    setFormStep(2)
    setShowCaptcha(true)
  }

  const handleLogin = () => {
    if (password !== confirmPassword) {
      alert('❌ Passwords don\'t match!')
      setAttempts(attempts + 1)
      if (attempts > 2) {
        setShowPopup(true)
      }
      return
    }
    setShowLoading(true)
    setTimeout(() => {
      setShowLoading(false)
      setCurrentPage('home')
    }, 5000)
  }

  return (
    <div className="login-container stone-age-bg">
      <ChaosNotifications />
      <DecorativeElements />
      {showPopup && <ChaosPopup onClose={() => setShowPopup(false)} />}
      {showLoading && <FakeLoadingScreen />}
      {showCaptcha && <ChaosCaptcha onVerify={() => { setShowCaptcha(false); setFormStep(2); }} />}

      <header className="login-header">
        <h1>🔐 CURSED LOGIN 🔐</h1>
        <p>Enter if you dare...</p>
      </header>

      <div className="login-box">
        {formStep === 0 && (
          <div className="login-step">
            <h2>Step 1: Email</h2>
            <div className="form-group">
              <label>📧 Email Address:</label>
              <input
                type="email"
                placeholder="example@chaos.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <button className="next-btn" onClick={handleEmailSubmit}>
              NEXT →
            </button>
          </div>
        )}

        {formStep === 1 && (
          <div className="login-step">
            <h2>Step 2: Password of Chaos</h2>
            <div className="form-group">
              <label>🔑 Create Password:</label>
              <input
                type="password"
                placeholder="Make it impossible..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="password-rules">
              <h4>Password Rules (ALL REQUIRED):</h4>
              <ul>
                {passwordRules.map((rule, idx) => (
                  <li key={idx}>
                    {rule}
                  </li>
                ))}
              </ul>
            </div>

            <button className="next-btn" onClick={handlePasswordSubmit}>
              VERIFY PASSWORD →
            </button>
            <button className="back-btn" onClick={() => setFormStep(0)}>
              ← BACK
            </button>
          </div>
        )}

        {formStep === 2 && (
          <div className="login-step">
            <h2>Step 3: Confirm & Enter</h2>
            <div className="form-group">
              <label>🔐 Confirm Password:</label>
              <input
                type="password"
                placeholder="Type it again..."
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            <div className="fake-ad">
              🎁 CLICK HERE TO WIN FREE PIZZA! 🍕 (NOT RELATED TO LOGIN)
            </div>

            <button className="moving-btn login-submit" onClick={handleLogin}>
              ENTER THE CHAOS 🔥
            </button>
            <button className="back-btn" onClick={() => setFormStep(1)}>
              ← BACK
            </button>
          </div>
        )}
      </div>

      <div className="confusing-nav">
        <button>Help?</button>
        <button>Settings</button>
        <button>About</button>
        <button>Random</button>
        <button>Logout?</button>
        <button>Admin</button>
      </div>

      <footer className="stone-footer">
        <p>🔒 Your data is NOT safe with us | We will sell your soul to dinosaurs</p>
      </footer>
    </div>
  )
}

export default Login