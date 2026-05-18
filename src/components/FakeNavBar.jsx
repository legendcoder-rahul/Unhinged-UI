import React, { useState, useEffect } from 'react'
import './styles/fakenavbar.css'

export default function FakeNavBar() {
  const [glitch, setGlitch] = useState(false)
  const [scanning, setScanning] = useState(false)
  const [notifications, setNotifications] = useState([])

  useEffect(() => {
    const glitchTimer = setInterval(() => {
      if (Math.random() > 0.8) {
        setGlitch(true)
        setTimeout(() => setGlitch(false), 150)
      }
    }, 2000)
    return () => clearInterval(glitchTimer)
  }, [])

  useEffect(() => {
    const scanTimer = setInterval(() => {
      setScanning(!scanning)
    }, 800)
    return () => clearInterval(scanTimer)
  }, [scanning])

  useEffect(() => {
    const fakeNotif = setInterval(() => {
      const messages = [
        '📡 Signal lost',
        '🔌 Modem disconnected',
        '💾 Disk I/O error',
        '⚠️ System unstable',
        '🌐 Gateway timeout',
        '🔋 Battery low',
        '📞 Dial tone...',
      ]
      if (Math.random() > 0.6) {
        const msg = messages[Math.floor(Math.random() * messages.length)]
        setNotifications(prev => [...prev, msg])
        setTimeout(() => {
          setNotifications(prev => prev.slice(1))
        }, 3000)
      }
    }, 4000)
    return () => clearInterval(fakeNotif)
  }, [])

  return (
    <div className={`fake-navbar ${glitch ? 'glitch-active' : ''}`}>
      <div className="navbar-top">
        <div className="navbar-title">SYSTEM MONITOR v0.1 [RUNNING]</div>
        <div className="navbar-status">
          <span className={scanning ? 'status-active' : 'status-inactive'}>●</span>
          <span>ONLINE</span>
        </div>
      </div>

      <div className="system-info">
        <div className="info-item">
          <span className="label">CPU:</span>
          <span className="value">{Math.floor(Math.random() * 100)}%</span>
        </div>
        <div className="info-item">
          <span className="label">RAM:</span>
          <span className="value">{Math.floor(Math.random() * 100)}%</span>
        </div>
        <div className="info-item">
          <span className="label">HDD:</span>
          <span className="value">{Math.floor(Math.random() * 100)}%</span>
        </div>
        <div className="info-item">
          <span className="label">PING:</span>
          <span className="value">{Math.floor(Math.random() * 500)}ms</span>
        </div>
      </div>

      <div className="notifications-ticker">
        {notifications.map((notif, idx) => (
          <div key={idx} className="ticker-message">
            {notif}
          </div>
        ))}
      </div>

      <div className="fake-tabs">
        <button className="fake-tab active">File Edit View Tools Help</button>
        <button className="fake-tab">⊠ ⊡ ⊞</button>
      </div>
    </div>
  )
}
