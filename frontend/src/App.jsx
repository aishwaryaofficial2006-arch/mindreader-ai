import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default function App() {
  const [screen, setScreen] = useState('loading');
  const [playerName, setPlayerName] = useState('');
  const [playerStats, setPlayerStats] = useState(null);
  const [todayRiddle, setTodayRiddle] = useState(null);
  const [userGuess, setUserGuess] = useState('');
  const [gameResult, setGameResult] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [hasGuessedToday, setHasGuessedToday] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setTimeout(() => loadHomePage(), 800);
  }, []);

  const loadHomePage = async () => {
    try {
      const leaderRes = await axios.get(`${API_URL}/api/leaderboard`);
      setLeaderboard(leaderRes.data);
    } catch (err) {
      console.error('Error:', err);
    }
    setScreen('home');
  };

  const startGame = async (e) => {
    e.preventDefault();
    if (!playerName.trim()) return;

    setIsLoading(true);
    try {
      const res = await axios.post(`${API_URL}/api/game/start`, {
        playerName: playerName
      });
      
      setPlayerStats(res.data.playerStats);
      setTodayRiddle(res.data.riddle);
      setHasGuessedToday(res.data.hasGuessedToday);
      
      setTimeout(() => {
        if (res.data.hasGuessedToday) {
          setScreen('results');
          setGameResult({ alreadyGuessed: true, playerStats: res.data.playerStats });
        } else {
          setScreen('playing');
        }
        setIsLoading(false);
      }, 600);
    } catch (err) {
      alert('Error: ' + err.message);
      setIsLoading(false);
    }
  };

  const submitGuess = async (e) => {
    e.preventDefault();
    if (!userGuess.trim()) return;

    setIsLoading(true);
    try {
      const res = await axios.post(`${API_URL}/api/game/guess`, {
        playerName: playerName,
        guess: userGuess
      });

      setGameResult(res.data);
      setPlayerStats(res.data.playerStats);

      setTimeout(() => {
        setScreen('results');
        setIsLoading(false);
        fetchLeaderboard();
      }, 1000);
    } catch (err) {
      alert('Error: ' + err.message);
      setIsLoading(false);
    }
  };

  const fetchLeaderboard = async () => {
    try {
      const leaderRes = await axios.get(`${API_URL}/api/leaderboard`);
      setLeaderboard(leaderRes.data);
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const playAgain = () => {
    setPlayerName('');
    setUserGuess('');
    setGameResult(null);
    setTodayRiddle(null);
    setScreen('home');
    loadHomePage();
  };

  return (
    <div className="app">
      {isLoading && <div className="overlay"><div className="spinner"></div></div>}

      {screen === 'loading' && (
        <div className="screen loading-screen">
          <div className="logo-animation">🧩</div>
          <h1>Daily Riddle Challenge</h1>
        </div>
      )}

      {screen === 'home' && (
        <div className="screen home-screen">
          <div className="stars"></div>
          <div className="container">
            <div className="floating-icons">
              <span className="icon icon1">🧩</span>
              <span className="icon icon2">💡</span>
              <span className="icon icon3">🎯</span>
              <span className="icon icon4">🏆</span>
              <span className="icon icon5">🔥</span>
            </div>

            <div className="header-section">
              <h1 className="title">🧩 Daily Riddle</h1>
              <p className="subtitle">One riddle • One guess • Build your streak</p>
              
              <div className="info-grid">
                <div className="info-card">
                  <div className="info-icon">✅</div>
                  <div className="info-text">Correct → Streak +1</div>
                </div>
                <div className="info-card">
                  <div className="info-icon">❌</div>
                  <div className="info-text">Wrong → Reset</div>
                </div>
                <div className="info-card">
                  <div className="info-icon">⏳</div>
                  <div className="info-text">Miss Day → Reset</div>
                </div>
              </div>
            </div>

            <form onSubmit={startGame} className="form">
              <input
                type="text"
                placeholder="Enter your name..."
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                className="input"
                required
              />
              <button type="submit" className="btn btn-primary">
                🎮 Play Now
              </button>
            </form>

            <div className="leaderboard-section">
              <h2>🏆 Top Streaks</h2>
              <div className="leaderboard">
                {leaderboard.length > 0 ? (
                  leaderboard.map((player, idx) => (
                    <div key={idx} className={`leaderboard-item rank-${idx}`}>
                      <span className="medal">
                        {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : '⭐'}
                      </span>
                      <span className="name">{player.playerName}</span>
                      <span className="streak-badge">🔥 {player.currentStreak}</span>
                    </div>
                  ))
                ) : (
                  <p className="empty">🌟 Be the first player!</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {screen === 'playing' && todayRiddle && (
        <div className="screen playing-screen">
          <div className="container">
            <button className="btn-back" onClick={playAgain}>← Back</button>

            <div className="riddle-card pulse">
              <div className="riddle-icon">🤔</div>
              <h2>Today's Riddle</h2>
              <div className="riddle-text">{todayRiddle.riddle}</div>
              <div className="hint-box">
                <span className="hint-icon">💡</span>
                <span className="hint-text">{todayRiddle.hint}</span>
              </div>
            </div>

            <form onSubmit={submitGuess} className="form">
              <input
                type="text"
                placeholder="Your answer..."
                value={userGuess}
                onChange={(e) => setUserGuess(e.target.value)}
                className="input"
                required
                autoFocus
              />
              <button type="submit" className="btn btn-primary">
                ✓ Submit
              </button>
            </form>

            <div className="rules-box">
              <p>⚠️ You only get ONE guess per day!</p>
            </div>
          </div>
        </div>
      )}

      {screen === 'results' && gameResult && (
        <div className="screen results-screen">
          <div className="container">
            {gameResult.alreadyGuessed ? (
              <div className="result-card already-guessed fadeIn">
                <div className="result-icon">⏳</div>
                <h2>Already Answered Today</h2>
                <p>Come back tomorrow for a new riddle!</p>
              </div>
            ) : gameResult.isCorrect ? (
              <div className="result-card correct celebrate">
                <div className="confetti"></div>
                <div className="result-icon">🎉</div>
                <h2>CORRECT! 🎯</h2>
                <p className="answer">Answer: <strong>{gameResult.answer}</strong></p>
                <p className="explanation">{gameResult.explanation}</p>
              </div>
            ) : (
              <div className="result-card wrong shake">
                <div className="result-icon">😅</div>
                <h2>Not Quite...</h2>
                <p className="answer">Answer: <strong>{gameResult.answer}</strong></p>
                <p className="explanation">{gameResult.explanation}</p>
              </div>
            )}

            {playerStats && (
              <div className="stats-card slideIn">
                <div className="stat">
                  <div className="stat-label">Current Streak</div>
                  <div className="stat-value">🔥 {playerStats.currentStreak}</div>
                </div>
                <div className="stat">
                  <div className="stat-label">Best Streak</div>
                  <div className="stat-value">⭐ {playerStats.bestStreak}</div>
                </div>
              </div>
            )}

            <button onClick={playAgain} className="btn btn-primary">
              Home
            </button>
          </div>
        </div>
      )}
    </div>
  );
}