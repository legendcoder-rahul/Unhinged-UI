import React, { useState, useEffect } from 'react'
import './styles/pageloader.css'

export default function PageLoader({ isLoading, page }) {
  const loadingMessages = [
    '⏳ Initializing chaos...',
    '🔄 Buffering your disappointment...',
    '📡 Transmitting to the void...',
    '🖥️ Defragmenting expectations...',
    '🔌 Reconnecting dial-up modem...',
    '💾 Saving to floppy disk...',
    '🐌 Moving at 56k speed...',
    '⚙️ Spinning up the hamster wheel...',
    '🌐 Consulting the ancient servers...',
    '📊 Calculating chaos coefficient...',
  ]

  const [messageIndex, setMessageIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setMessageIndex(Math.floor(Math.random() * loadingMessages.length))
    }, 400)
    return () => clearInterval(timer)
  }, [])

  if (!isLoading) return null

  return (
    <div className="page-loader-overlay">
      <div className="loader-box">
        <div className="loader-spinner">
          <div className="spinner-text">⏳</div>
        </div>
        <div className="loader-message">
          {loadingMessages[messageIndex]}
        </div>
        <div className="loader-bar">
          <div className="loader-progress" style={{ width: '87%' }}></div>
        </div>
        <div className="loader-details">
          Loading: {page} | Speed: 56.4 kbps | Time: ∞
        </div>
      </div>
    </div>
  )
}
