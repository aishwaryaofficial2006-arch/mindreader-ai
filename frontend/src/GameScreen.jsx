import React, { useState } from 'react';

export default function GameScreen({ game, onAnswer, onGuess }) {
  const [showGuessInput, setShowGuessInput] = useState(false);
  const [guessInput, setGuessInput] = useState('');

  const handleGuess = () => {
    if (guessInput.trim()) {
      onGuess(guessInput);
      setGuessInput('');
      setShowGuessInput(false);
    }
  };

  const personaEmoji = {
    curious: '🤔',
    logical: '🧮',
    creative: '🎨'
  };

  const progress = (game.questionsAsked / 20) * 100;

  return (
    <div className="game-screen">
      <div className="game-header">
        <h2>🧠 MindReader AI</h2>
        <div className="game-stats">
          <p>Questions: {game.questionsAsked}/20</p>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      </div>

      <div className="game-content">
        <div className="ai-card">
          <div className="ai-persona">
            {personaEmoji[game.aiPersonality] || '🤖'} {game.aiPersonality}
          </div>
          <div className="ai-confidence">
            Confidence: {game.aiConfidence}%
          </div>
          <div className="confidence-bar">
            <div 
              className="confidence-fill" 
              style={{ width: `${game.aiConfidence}%` }}
            ></div>
          </div>
        </div>

        <div className="question-box">
          <h3 className="question">❓ {game.currentQuestion}</h3>
          
          <div className="answer-buttons">
            <button 
              onClick={() => onAnswer('yes')}
              className="btn btn-yes"
            >
              Yes
            </button>
            <button 
              onClick={() => onAnswer('no')}
              className="btn btn-no"
            >
              No
            </button>
            <button 
              onClick={() => onAnswer('unclear')}
              className="btn btn-unclear"
            >
              Not Sure
            </button>
          </div>
        </div>

        {showGuessInput && (
          <div className="guess-box">
            <input
              type="text"
              placeholder="What is your guess?"
              value={guessInput}
              onChange={(e) => setGuessInput(e.target.value)}
              className="guess-input"
              autoFocus
            />
            <button onClick={handleGuess} className="btn btn-guess">
              Submit Guess
            </button>
          </div>
        )}

        {!showGuessInput && game.questionsAsked >= 5 && (
          <button 
            onClick={() => setShowGuessInput(true)}
            className="btn btn-try-guess"
          >
            AI Wants to Guess 🎯
          </button>
        )}
      </div>
    </div>
  );
}