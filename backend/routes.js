const express = require('express');
const router = express.Router();
const db = require('./database');
const { getDailyRiddle } = require('./riddles');

// Start game
router.post('/api/game/start', (req, res) => {
  try {
    const { playerName } = req.body;

    // Get or create player
    const playerStats = db.getOrCreatePlayer(playerName);
    
    // Get today's riddle
    const riddle = getDailyRiddle();
    
    // Check if already guessed today
    const hasGuessedToday = db.hasGuessedToday(playerName);

    res.json({
      playerStats,
      riddle,
      hasGuessedToday
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Submit guess
router.post('/api/game/guess', (req, res) => {
  try {
    const { playerName, guess } = req.body;

    // Get today's riddle
    const riddle = getDailyRiddle();
    
    // Check answer
    const isCorrect = guess.toLowerCase().trim() === riddle.answer.toLowerCase();

    // Update player stats
    const playerStats = db.recordGuess(playerName, isCorrect);

    res.json({
      isCorrect,
      answer: riddle.answer,
      explanation: riddle.explanation,
      playerStats
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get leaderboard
router.get('/api/leaderboard', (req, res) => {
  try {
    const leaderboard = db.getLeaderboard();
    res.json(leaderboard);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;