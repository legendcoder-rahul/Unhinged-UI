import React, { useState, useEffect } from 'react'
import './styles/decorative.css'

export default function DecorativeElements() {
  const [elements, setElements] = useState([])

  useEffect(() => {
    const timer = setInterval(() => {
      if (Math.random() > 0.7) {
        const types = ['warning', 'error', 'message', 'alert']
        const type = types[Math.floor(Math.random() * types.length)]
        const icons = ['⚠️', '❌', '💾', '📂', '🔔', '🔥', '⏳', '📡']
        const messages = [
          'System integrity check failed',
          'Memory leak detected',
          'Unexpected behavior in sector 7',
          'Partition table corrupted',
          'Kernel panic imminent',
          'Backup failed',
          'Cache miss rate: 99%',
          'Network card disconnected',
          'Port already in use',
          'Service unavailable',
        ]
        
        const id = Math.random()
        const newElement = {
          id,
          type,
          icon: icons[Math.floor(Math.random() * icons.length)],
          message: messages[Math.floor(Math.random() * messages.length)],
          position: Math.floor(Math.random() * 80) + 10,
        }

        setElements(prev => [...prev, newElement])

        setTimeout(() => {
          setElements(prev => prev.filter(e => e.id !== id))
        }, 4000)
      }
    }, 3000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="decorative-container">
      {elements.map(element => (
        <div
          key={element.id}
          className={`decorative-element ${element.type}`}
          style={{ bottom: `${element.position}px` }}
        >
          <span className="element-icon">{element.icon}</span>
          <span className="element-message">{element.message}</span>
          <span className="element-close">✕</span>
        </div>
      ))}
    </div>
  )
}
