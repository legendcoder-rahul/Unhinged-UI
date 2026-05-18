import React, { useEffect } from 'react'
import '../pages/styles/chaos.css'

export default function OrderCompletedPopup({ onViewStatus, onDismiss }) {
  useEffect(() => {
    const audio = new Audio('/song.mp3')
    audio.volume = 0.45
    audio.play().catch(() => {})
  }, [])

  return (
    <div className="notifications-container order-completed-overlay">
      <div className="success order-completed-card">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg
              aria-hidden="true"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
              className="success-svg"
            >
              <path
                clipRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                fillRule="evenodd"
              />
            </svg>
          </div>
          <div className="success-prompt-wrap">
            <p className="success-prompt-heading">
              Order completed
              <span className="checkmark">✓</span>
            </p>
            <div className="success-prompt-prompt">
              <p>
                You're happy now? Does this impulsive action is really going to satisfy you? Don't answer me, answer yourself. Anyway, your party-size pizza combo is on it's way.
              </p>
            </div>
            <div className="success-comment-box">
              <p className="success-comment-label">Comment</p>
              <p className="success-comment-text">
                Zomato-style note: Your order is confirmed. Track it before it disappears into the void.
              </p>
            </div>
            <div className="success-button-container">
              <button className="success-button-main" type="button" onClick={onViewStatus}>
                View status
              </button>
              <button className="success-button-secondary" type="button" onClick={onDismiss}>
                Dismiss
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
