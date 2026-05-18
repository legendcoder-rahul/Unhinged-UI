import React from 'react'

export default function ChaosCaptcha({ onVerify }) {
  const [answer, setAnswer] = useState('')
  const [attempts, setAttempts] = useState(0)

  const questions = [
    {
      q: 'What is 2 + 2?',
      answers: ['5', '3', '🦖', 'yes'],
      correct: 0
    },
    {
      q: 'What color is the sky in the stone age?',
      answers: ['potato', 'confused', 'brown', 'sideways'],
      correct: 1
    },
    {
      q: 'How many dinosaurs fit in a cave?',
      answers: ['all of them', '42', 'purple', 'yes'],
      correct: 0
    },
    {
      q: 'What is the meaning of life?',
      answers: ['42', 'confusion', 'pizza', 'loading...'],
      correct: 0
    },
  ]

  const question = questions[Math.floor(Math.random() * questions.length)]

  const handleSubmit = (index) => {
    if (index === question.correct) {
      onVerify()
    } else {
      setAttempts(attempts + 1)
      if (attempts > 3) {
        alert('🤖 You are not human enough! Try again!')
        setAttempts(0)
      }
    }
  }

  return (
    <div className="captcha-modal">
      <div className="captcha-box">
        <h3>🤖 VERIFY YOU'RE NOT A ROBOT</h3>
        <p className="captcha-q">{question.q}</p>
        
        <div className="captcha-options">
          {question.answers.map((ans, idx) => (
            <button
              key={idx}
              className="captcha-btn"
              onClick={() => handleSubmit(idx)}
            >
              {ans}
            </button>
          ))}
        </div>

        {attempts > 0 && <p className="error-text">❌ Wrong! Attempts: {attempts}/5</p>}
        
        <p className="captcha-footer">This CAPTCHA is for your "security"</p>
      </div>
    </div>
  )
}
