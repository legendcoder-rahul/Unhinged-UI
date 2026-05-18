import React, { useState, useEffect } from 'react'

export default function FakeLoadingScreen() {
  const [progress, setProgress] = useState(0)
  const [message, setMessage] = useState('Initializing chaos...')

  useEffect(() => {
    // Play sound when loading screen appears
    const audio = new Audio('/song.mp3')
    audio.volume = 0.4
    audio.play().catch(() => {})
  }, [])

  const messages = [
    'Loading confusion...',
    'Generating frustration...',
    'Compiling bad decisions...',
    'Stealing your sanity...',
    'Corrupting database...',
    'Installing malware... JK!',
    'Spinning hamster wheel...',
    'Consulting the elders...',
    'Negotiating with dinosaurs...',
    'Almost there... maybe...',
    'Just kidding, starting over...',
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        const next = prev + Math.random() * 15
        if (next >= 100) return 99
        return next
      })

      if (Math.random() > 0.7) {
        setMessage(messages[Math.floor(Math.random() * messages.length)])
      }
    }, 300)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fake-loading-overlay">
      <div className="loading-container">
        <div className="loading-emoji">🔄</div>
        <h2>LOADING YOUR CHAOS</h2>
        <p>{message}</p>
        
        <div className="progress-bar-fake">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
        
        <p className="progress-text">{Math.floor(progress)}%</p>
        <p className="eta-text">ETA: Unknown</p>
        
        <div className="loading-tips">
          <p>💡 Tip: Don't close this window!</p>
          <p>⚡ Or do... we dare you!</p>
        </div>
      </div>
    </div>
  )
}
