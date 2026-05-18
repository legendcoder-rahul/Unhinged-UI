import React, { useState, useEffect } from 'react'
import '../styles/sadmeals.css'

export default function SadMealsLanding({ setCurrentPage }) {
  const [foods, setFoods] = useState([
    { id: 1, name: 'Cold Fries', status: 'PROCESSED', price: '₹49' },
    { id: 2, name: 'Mystery Bag', status: 'IN_TRANSIT', price: '₹99' },
    { id: 3, name: 'Soggy Napkins', status: 'PROCESSED', price: '₹25' },
    { id: 4, name: 'Grease Trap', status: 'FAILED', price: '₹149' },
    { id: 5, name: 'Lukewarm Burger', status: 'PROCESSING', price: '₹89' },
    { id: 6, name: 'Liquid-ish Soup', status: 'QUESTIONABLE', price: '₹59' },
    { id: 7, name: 'Proto Sludge Cake', status: 'SUSPICIOUS', price: '₹79' },
    { id: 8, name: 'Gray Water Soup', status: 'DEPRESSING', price: '₹39' },
  ])

  const [glitchText, setGlitchText] = useState('SAD_MEALS')
  const [scanlines, setScanlines] = useState(true)

  useEffect(() => {
    const timer = setInterval(() => {
      if (Math.random() > 0.7) {
        setGlitchText(prev => prev === 'SAD_MEALS' ? 'S4D_M34L5' : 'SAD_MEALS')
      }
    }, 500)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    // Play sound when page loads
    const audio = new Audio('/song.mp3')
    audio.volume = 0.3
    audio.play().catch(() => {})
  }, [])

  const getStatusColor = (status) => {
    const colors = {
      'PROCESSED': '#00ff00',
      'IN_TRANSIT': '#ffff00',
      'PROCESSING': '#0088ff',
      'FAILED': '#ff0000',
      'QUESTIONABLE': '#ff8800',
      'SUSPICIOUS': '#ff00ff',
      'DEPRESSING': '#888888'
    }
    return colors[status] || '#00ff00'
  }

  return (
    <div className="sad-meals-container">
      <div className="scanlines"></div>
      
      <header className="sad-header">
        <div className="terminal-bar">
          <div className="terminal-title">SAD_MEALS Terminal v0.1</div>
          <div className="terminal-controls">
            <span className="control-btn min">_</span>
            <span className="control-btn max">□</span>
            <span className="control-btn close" onClick={() => alert('😞 Application terminated')}>✕</span>
          </div>
        </div>
        <div className="header-content">
          <h1 className="glitch" data-text={glitchText}>{glitchText}</h1>
          <p className="header-subtitle">Processing since 1996...</p>
          <p className="warning-text">⚠️ DELIVERY STATUS: UNDER CONSTRUCTION (and has been for 30 years)</p>
        </div>
      </header>

      <div className="sad-main">
        <aside className="sad-sidebar">
          <div className="sidebar-title">MENU_ITEMS.EXE</div>
          <nav className="sad-nav">
            <button className="sad-nav-btn" onClick={() => setCurrentPage('login')}>
              🔐 Login
            </button>
            <button className="sad-nav-btn" onClick={() => setCurrentPage('menu')}>
              🍽️ Order
            </button>
            <button className="sad-nav-btn" onClick={() => setCurrentPage('delivery')}>
              📦 Track
            </button>
            <button className="sad-nav-btn error">
              🚨 Complaint
            </button>
          </nav>
          <div className="sidebar-info">
            <p>Delivery since 1996</p>
            <p className="error-msg">ERROR: Service Down</p>
            <p className="status">STATUS: Broken</p>
          </div>
        </aside>

        <section className="sad-content">
          <div className="warning-box">
            <span className="warning-icon">⚠️</span>
            <span>SYSTEM WARNING: Food quality not guaranteed. Complaints filed into /dev/null</span>
          </div>

          <div className="foods-container">
            <div className="foods-title">
              <span>AVAILABLE_ITEMS.LOG</span>
              <span className="time-stamp">[TIMESTAMP: BROKEN]</span>
            </div>

            <div className="foods-grid">
              {foods.map((food) => (
                <div key={food.id} className="food-item" style={{ borderColor: getStatusColor(food.status) }}>
                  <div className="food-header">
                    <span className="food-name">{food.name}</span>
                    <span className="food-price" style={{ color: getStatusColor(food.status) }}>
                      {food.price}
                    </span>
                  </div>
                  <div className="food-status" style={{ color: getStatusColor(food.status) }}>
                    STATUS: {food.status}
                  </div>
                  <div className="food-details">
                    <p>Origin: UNKNOWN</p>
                    <p>Quality: QUESTIONABLE</p>
                    <p>Edibility: MAYBE</p>
                  </div>
                  <button className="order-btn">
                    ORDER_NOW.EXE
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="error-section">
            <div className="error-header">SYSTEM_ERROR</div>
            <div className="error-message">
              <p>Error Code: SAD_ERR_0x404_DELIVERY_NOT_FOUND</p>
              <p>Message: Your food may arrive. Or it may not. We're not sure anymore.</p>
              <p className="error-code">&gt; _ [Cursor blinking into the void]</p>
            </div>
          </div>

          <div className="billing-section">
            <div className="billing-title">BILLING_BREAKDOWN</div>
            <table className="billing-table">
              <tr>
                <td>Food Cost:</td>
                <td className="amount">₹1,234.56</td>
              </tr>
              <tr>
                <td>Delivery Fee:</td>
                <td className="amount">₹999.99</td>
              </tr>
              <tr>
                <td>Processing Fee:</td>
                <td className="amount">₹₹₹???</td>
              </tr>
              <tr className="total-row">
                <td>TOTAL EXISTENTIAL COST:</td>
                <td className="amount">₹∞</td>
              </tr>
            </table>
          </div>

          <div className="action-buttons">
            <button className="exec-btn green" onClick={() => setCurrentPage('menu')}>
              📂 PROCEED_TO_MENU [RISKY]
            </button>
            <button className="exec-btn pink">
              📞 SEND_HELP.COM
            </button>
            <button className="exec-btn red" onClick={() => alert('😞 Cannot exit. Application is trapped.')}>
              ❌ EXIT [LOCKED]
            </button>
          </div>

          <div className="footer-text">
            <p>&copy; 1996-∞ SAD_MEALS | Delivery Status: Under Construction Forever</p>
            <p><a href="#">Broken Link</a> | <a href="#">Terms of Despair</a> | <a href="#">Cry for Help</a></p>
          </div>
        </section>
      </div>
    </div>
  )
}
