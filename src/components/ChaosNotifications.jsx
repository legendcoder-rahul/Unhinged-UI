import React, { useState, useEffect } from 'react'

export default function ChaosNotifications() {
  const [notifications, setNotifications] = useState([])

  useEffect(() => {
    const messages = [
      '📬 You have 1 new message! (FAKE)',
      '🎉 SPAM: Congratulations!',
      '⚠️ Your order might arrive... or not',
      '🔔 Random notification #' + Math.floor(Math.random() * 1000),
      '💀 This is fake news',
      '🎭 Acting notification',
      '🚀 We are going to space!',
      '🍕 Pizza delivery... not yours',
    ]

    const interval = setInterval(() => {
      if (Math.random() > 0.6) {
        // Play sound when notification appears
        const audio = new Audio('/song.mp3')
        audio.volume = 0.3
        audio.play().catch(() => {})

        const newNotif = {
          id: Date.now(),
          message: messages[Math.floor(Math.random() * messages.length)]
        }
        setNotifications(prev => [...prev, newNotif])

        setTimeout(() => {
          setNotifications(prev => prev.filter(n => n.id !== newNotif.id))
        }, 3000)
      }
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="chaos-notifications">
      {notifications.map(notif => (
        <div key={notif.id} className="notification-toast">
          {notif.message}
        </div>
      ))}
    </div>
  )
}
