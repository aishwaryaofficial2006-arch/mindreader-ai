import React, { useState, useEffect } from 'react';
import axios from 'axios';
import io from 'socket.io-client';
import GameScreen from './src/GameScreen';
import Leaderboard from './src/Leaderboard';
import './styles.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

export default function App() {
  const [gameState, setGameState] = useState('home');
  const [playerName, setPlayerName] = useState('');
  const [currentGame, setCurrentGame] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const newSocket = io(SOCKET_URL, {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5
    });

    newSocket.on('leaderboard_update', (data) => {
      setLeaderboard(data);
    });

    newSocket.on('game_update', (data) => {
      setCurrentGame(data);
    });

    setSocket(newSocket);
    fetchLeaderboard();

    return () => newSocket.close();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/leaderboard`);
      setLeaderboard(res.data);
    } catch (err) {
      console.error('Error fetching leaderboard:', err);
    }
  };

  const startGame = async (e) => {
    e.preventDefault();
    if (!playerName.trim()) return;

    try {
      const res = await axios.post(`${API_URL}/api/game/start`, {
        playerName: playerName
      });
      setCurrentGame(res.data);
      setGameState('playing');
    } catch (err) {
      alert('Error starting game: ' + err.message);
    }
  };

  const submitAnswer = async (answer) => {
    try {
      const res = await axios.post(`${API_URL}/api/game/${currentGame.id}/answer`, {
        answer: answer
      });
      setCurrentGame(res.data);

      if (res.data.status === 'finished') {
        setGameState('results');
      }
    } catch (err) {
      alert('Error submitting answer: ' + err.message);
    }
  };

  const guessAnswer = async (guess) => {
    try {
      const res = await axios.post(`${API_URL}/api/game/${currentGame.id}/guess`, {
        guess: guess
      });
      setCurrentGame(res.data);
      if (res.data.status === 'finished') {
        setGameState('results');
      }
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  return (
    <div className="app">
      {gameState === 'home' && (
        <div className="home-screen">
          <div className="header">
            <h1>🧠 MindReader AI</h1>
            <p>Think of something. Let AI guess it.</p>
          </div>

          <form onSubmit={startGame} className="start-form">
            <input
              type="text"
              placeholder="Enter your name..."
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              className="name-input"
            />
            <button type="submit" className="start-btn">Start Game</button>
          </form>

          <Leaderboard leaderboard={leaderboard} />
        </div>
      )}

      {gameState === 'playing' && currentGame && (
        <GameScreen
          game={currentGame}
          onAnswer={submitAnswer}
          onGuess={guessAnswer}
        />
      )}

      {gameState === 'results' && currentGame && (
        <div className="results-screen">
          <h2>{currentGame.aiGuessed ? '🎉 AI Won!' : '🏆 You Won!'}</h2>
          <p>Questions Asked: {currentGame.questionsAsked}/20</p>
          <p>AI Guessed: {currentGame.finalGuess}</p>
          <button 
            onClick={() => {
              setGameState('home');
              setCurrentGame(null);
            }}
            className="play-again-btn"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
}