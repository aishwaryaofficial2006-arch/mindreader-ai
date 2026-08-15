let players = {};
const guesses = {};

function getOrCreatePlayer(playerName) {
  if (!players[playerName]) {
    players[playerName] = {
      playerName: playerName,
      currentStreak: 0,
      bestStreak: 0,
      lastGuessDate: null
    };
  }
  return players[playerName];
}

function hasGuessedToday(playerName) {
  const today = new Date().toISOString().split('T')[0];
  const key = `${playerName}_${today}`;
  return !!guesses[key];
}

function recordGuess(playerName, isCorrect) {
  const today = new Date().toISOString().split('T')[0];
  const key = `${playerName}_${today}`;
  
  const player = getOrCreatePlayer(playerName);
  
  if (isCorrect) {
    player.currentStreak += 1;
    if (player.currentStreak > player.bestStreak) {
      player.bestStreak = player.currentStreak;
    }
  } else {
    player.currentStreak = 0;
  }
  
  guesses[key] = true;
  player.lastGuessDate = today;
  
  return player;
}

function getLeaderboard() {
  return Object.values(players)
    .sort((a, b) => b.currentStreak - a.currentStreak)
    .slice(0, 10);
}

module.exports = {
  getOrCreatePlayer,
  hasGuessedToday,
  recordGuess,
  getLeaderboard
};