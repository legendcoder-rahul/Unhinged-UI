import React, { useState, useEffect } from 'react'
import ChaosPopup from '../components/ChaosPopup'
import ChaosNotifications from '../components/ChaosNotifications'
import './styles/home.css'
import './styles/chaos.css'

export default function Home({ setCurrentPage }) {
  const [items, setItems] = useState([
    { id: 1, name: 'Mammoth Burger', price: 599 },
    { id: 2, name: 'Tribal Pizza', price: 499 },
    { id: 3, name: 'Saber-tooth Steak', price: 799 },
  ])

  const [showPopup, setShowPopup] = useState(false)
  const [navRotation, setNavRotation] = useState([])

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true)
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    setNavRotation(Array(4).fill(0).map(() => Math.random() * 20 - 10))
  }, [])

  const randomRedirect = () => {
    const pages = ['home', 'menu', 'delivery']
    const randomPage = pages[Math.floor(Math.random() * pages.length)]
    setCurrentPage(randomPage)
  }

  return (
    <div className="home-container stone-age-bg">
      <ChaosNotifications />
      {showPopup && <ChaosPopup onClose={() => setShowPopup(false)} />}

      <header className="stone-age-header">
        <h1>🔥 STONE AGE FEAST 🔥</h1>
        <p className="tagline">Taste the Prehistoric Flavors!</p>
      </header>

      <nav className="stone-nav">
        <button 
          className="stone-btn" 
          onClick={() => setCurrentPage('home')}
          style={{ transform: `rotate(${navRotation[0]}deg)` }}
        >
          🏠 Home
        </button>
        <button 
          className="stone-btn" 
          onClick={() => setCurrentPage('menu')}
          style={{ transform: `rotate(${navRotation[1]}deg)` }}
        >
          🍖 Menu
        </button>
        <button 
          className="stone-btn" 
          onClick={() => setCurrentPage('delivery')}
          style={{ transform: `rotate(${navRotation[2]}deg)` }}
        >
          🚶 Delivery
        </button>
        <button 
          className="stone-btn" 
          onClick={randomRedirect}
          style={{ transform: `rotate(${navRotation[3]}deg)` }}
        >
          🎲 Random
        </button>
      </nav>

      <main className="home-main">
        <section className="hero">
          <div className="hero-text">
            <h2>Welcome to the Stone Age</h2>
            <p>Serving the finest prehistoric cuisine since the dawn of time!</p>
            <button className="cta-btn" onClick={() => setCurrentPage('menu')}>ORDER NOW 🍗</button>
          </div>
        </section>

        <div className="fake-ad" onClick={() => alert('Congratulations! You clicked a fake ad! 🎉')}>
          🚨 URGENT: Your cave has 50 VIRUSES! CLICK HERE NOW! 🚨
        </div>

        <section className="featured-items">
          <h2>⭐ Featured Dishes ⭐</h2>
          <div className="items-grid">
            {items.map((item) => (
              <div key={item.id} className="food-card">
                <div className="card-emoji">🍖</div>
                <h3>{item.name}</h3>
                <p className="price">₹{item.price}</p>
                <button className="add-btn" onClick={() => setShowPopup(true)}>Add to Cart</button>
              </div>
            ))}
          </div>
        </section>

        <section className="about-section">
          <h2>About Us</h2>
          <div className="about-text">
            <p>🦖 Since 10,000 BC, we've been serving the most authentic stone-age cuisine.</p>
            <p>🔥 Every meal is grilled over an open fire using traditional methods.</p>
            <p>🥩 Fresh, raw, and ready for your feast!</p>
          </div>
        </section>
      </main>

      <footer className="stone-footer">
        <p>&copy; 2026 Stone Age Feast | Grunts: +91 1234567890 | Complaints are ignored</p>
      </footer>
    </div>
  )
}
