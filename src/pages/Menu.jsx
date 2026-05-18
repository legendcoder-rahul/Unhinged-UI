import React, { useState, useEffect } from 'react'
import ChaosPopup from '../components/ChaosPopup'
import ChaosNotifications from '../components/ChaosNotifications'
import DecorativeElements from '../components/DecorativeElements'
import './styles/menu.css'
import './styles/chaos.css'

export default function Menu({ setCurrentPage }) {
  const [cart, setCart] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('meat')
  const [showPopup, setShowPopup] = useState(false)
  const [confirmationCount, setConfirmationCount] = useState(0)
  const [catRotations, setCatRotations] = useState([])

  useEffect(() => {
    setCatRotations([Math.random() * 20 - 10, Math.random() * 20 - 10, Math.random() * 20 - 10])
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  const menu = {
    meat: [
      { id: 1, name: 'Mammoth Burger', price: 599, desc: 'Huge & Juicy' },
      { id: 2, name: 'Saber-tooth Steak', price: 799, desc: 'Prime Cut' },
      { id: 3, name: 'Dinosaur Wings', price: 399, desc: 'Spicy Bites' },
      { id: 4, name: 'Caveman Ribs', price: 649, desc: 'Slow Cooked' },
    ],
    vegetarian: [
      { id: 5, name: 'Roasted Root Veggies', price: 299, desc: 'Earthy Delights' },
      { id: 6, name: 'Wild Berries Bowl', price: 249, desc: 'Nature\'s Candy' },
      { id: 7, name: 'Tribal Salad', price: 349, desc: 'Fresh Greens' },
    ],
    drinks: [
      { id: 8, name: 'Bone Broth', price: 149, desc: 'Warm & Nourishing' },
      { id: 9, name: 'Volcanic Lava (Spicy)', price: 199, desc: 'Hot Punch' },
      { id: 10, name: 'Spring Water', price: 99, desc: 'Pure & Fresh' },
    ],
  }

  const addToCart = (item) => {
    setCart([...cart, item])
    setShowPopup(true)
  }

  const handleCheckout = () => {
    if (confirmationCount < 3) {
      setConfirmationCount(confirmationCount + 1)
      alert(`Are you sure? (${confirmationCount + 1}/3 confirmations)`)
    } else {
      setCurrentPage('delivery')
    }
  }

  return (
    <div className="menu-container stone-age-bg">
      <ChaosNotifications />
      <DecorativeElements />
      {showPopup && <ChaosPopup onClose={() => setShowPopup(false)} />}

      <header className="menu-header">
        <h1>🍗 STONE AGE MENU 🍗</h1>
        <p>Select your prehistoric feast</p>
      </header>

      <nav className="stone-nav">
        <button className="stone-btn" onClick={() => setCurrentPage('home')}>🏠 Home</button>
        <button className="stone-btn" onClick={() => setCurrentPage('menu')}>🍖 Menu</button>
        <button className="stone-btn" onClick={() => setCurrentPage('delivery')}>🚶 Delivery</button>
      </nav>

      <main className="menu-main">
        <div className="category-selector">
          <button 
            className={`cat-btn ${selectedCategory === 'meat' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('meat')}
            style={{ transform: `rotate(${catRotations[0]}deg)` }}
          >
            🥩 Meat
          </button>
          <button 
            className={`cat-btn ${selectedCategory === 'vegetarian' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('vegetarian')}
            style={{ transform: `rotate(${catRotations[1]}deg)` }}
          >
            🥬 Vegetables
          </button>
          <button 
            className={`cat-btn ${selectedCategory === 'drinks' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('drinks')}
            style={{ transform: `rotate(${catRotations[2]}deg)` }}
          >
            🍶 Drinks
          </button>
        </div>

        <div className="fake-ad" onClick={() => alert('You won 1,000,000 stones! (Not really)🎉')}>
          💎 EXCLUSIVE DEAL: Limited time offer (expired 10 years ago) 💎
        </div>

        <div className="menu-grid">
          {menu[selectedCategory].map((item) => (
            <div key={item.id} className="menu-item">
              <div className="item-icon">
                {selectedCategory === 'meat' ? '🍖' : selectedCategory === 'vegetarian' ? '🥬' : '🍶'}
              </div>
              <h3>{item.name}</h3>
              <p className="item-desc">{item.desc}</p>
              <p className="item-price">₹{item.price}</p>
              <button className="order-btn" onClick={() => addToCart(item)}>
                Add to Order
              </button>
            </div>
          ))}
        </div>

        <div className="cart-info">
          <h3>🛒 Cart ({cart.length} items)</h3>
          {cart.length > 0 && (
            <>
              <p>Total: ₹{cart.reduce((sum, item) => sum + item.price, 0)}</p>
              <button className="checkout-btn" onClick={handleCheckout}>
                {confirmationCount === 0 ? 'Proceed to Delivery' : `Confirm ${confirmationCount}/3`}
              </button>
            </>
          )}
        </div>
      </main>

      <footer className="stone-footer">
        <p>&copy; 2026 Stone Age Feast | Fire-Grilled Perfection | No refunds ever</p>
      </footer>
    </div>
  )
}
