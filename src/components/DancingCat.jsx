import { useState } from 'react'
import catImage from '../assets/images/cat.svg'
import '../styles/DancingCat.css'

function DancingCat() {
  const [isAnimating, setIsAnimating] = useState(true)
  const [danceStyle, setDanceStyle] = useState('classic')

  const danceStyles = [
    { id: 'classic', name: 'Classic', emoji: '🎵' },
    { id: 'ballet', name: 'Ballet', emoji: '🩰' },
    { id: 'hiphop', name: 'Hip Hop', emoji: '🎤' },
    { id: 'disco', name: 'Disco', emoji: '🕺' },
    { id: 'swing', name: 'Swing', emoji: '🎺' },
    { id: 'breakdance', name: 'Breakdance', emoji: '🔥' }
  ]

  const toggleAnimation = () => {
    setIsAnimating(!isAnimating)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggleAnimation()
    }
  }

  const changeDanceStyle = (styleId) => {
    setDanceStyle(styleId)
    if (!isAnimating) {
      setIsAnimating(true)
    }
  }

  return (
    <div className="dancing-cat-container">
      <div className={`cat-wrapper ${isAnimating ? danceStyle : ''}`}>
        <img src={catImage} alt="Dancing Cat" className="cat-image" />
      </div>

      <div className="controls-container">
        <div className="dance-style-buttons">
          {danceStyles.map((style) => (
            <button
              key={style.id}
              className={`style-button ${danceStyle === style.id ? 'active' : ''}`}
              onClick={() => changeDanceStyle(style.id)}
              aria-label={`Switch to ${style.name} dance`}
            >
              {style.emoji} {style.name}
            </button>
          ))}
        </div>

        <button
          className="control-button"
          onClick={toggleAnimation}
          onKeyPress={handleKeyPress}
          aria-label={isAnimating ? 'Stop animation' : 'Start animation'}
        >
          {isAnimating ? 'Stop Dancing' : 'Start Dancing'}
        </button>
      </div>
    </div>
  )
}

export default DancingCat