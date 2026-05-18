import React, { useState, useEffect } from 'react'

export default function MovingButton({ children, onClick, className }) {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseEnter = () => {
    setPosition({
      x: (Math.random() - 0.5) * 200,
      y: (Math.random() - 0.5) * 200
    })
  }

  return (
    <button
      className={`moving-btn ${className}`}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        transition: 'transform 0.2s ease-out'
      }}
    >
      {children}
    </button>
  )
}
