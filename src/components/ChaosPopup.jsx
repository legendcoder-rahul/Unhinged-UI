import React, { useState, useEffect } from 'react'

export default function ChaosPopup({ onClose }) {
  const [position, setPosition] = useState({ top: Math.random() * 80, left: Math.random() * 80 })
  const [isMoving, setIsMoving] = useState(false)

  useEffect(() => {
    // Play sound when popup appears
    const audio = new Audio('/song.mp3')
    audio.volume = 0.5
    audio.play().catch(() => {})

    if (isMoving) {
      const interval = setInterval(() => {
        setPosition({
          top: Math.random() * 80,
          left: Math.random() * 80
        })
      }, 500)
      return () => clearInterval(interval)
    }
  }, [isMoving])

  const popups = [
    {
      title: '🎉 CONGRATS!',
      message: 'You have been selected as our 1,000,000th visitor!',
      emoji: '🏆'
    },
    {
      title: '⚠️ URGENT',
      message: 'Your device has 47 viruses! Click OK to fix!',
      emoji: '🦠'
    },
    {
      title: '🎁 FREE GIFT!',
      message: 'Claim your mystery prize NOW!',
      emoji: '🎁'
    },
    {
      title: '💰 SAVE NOW!',
      message: 'Prehistoric Discount: -99% (only for YOU!)',
      emoji: '💸'
    },
    {
      title: '🔔 NOTIFICATION',
      message: 'You have 47 unread cave messages!',
      emoji: '📬'
    },
    {
      title: '⏰ LIMITED TIME',
      message: 'Offer expires in 0.5 seconds!',
      emoji: '⏳'
    }
  ]

  const popup = popups[Math.floor(Math.random() * popups.length)]

  return (
    <div
      className="chaos-popup"
      style={{
        position: 'fixed',
        top: `${position.top}%`,
        left: `${position.left}%`,
        zIndex: 9999,
        cursor: isMoving ? 'not-allowed' : 'auto',
        transition: isMoving ? 'none' : 'all 0.3s ease'
      }}
    >
      <div className="popup-content">
        <div className="popup-emoji">{popup.emoji}</div>
        <h3>{popup.title}</h3>
        <p>{popup.message}</p>
        
        <div className="popup-buttons">
          <button
            className="popup-btn yes"
            onMouseEnter={() => setIsMoving(true)}
            onMouseLeave={() => setIsMoving(false)}
          >
            YES
          </button>
          <button className="popup-btn no" onClick={onClose}>
            NO
          </button>
          <button className="popup-btn maybe">
            MAYBE
          </button>
        </div>

        <div className="close-btn" onClick={onClose}>
          ✕
        </div>
      </div>
    </div>
  )
}
