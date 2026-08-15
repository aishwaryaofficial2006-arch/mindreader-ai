const db = require('./database');

function initWebSocket(io) {
  io.on('connection', (socket) => {
    console.log('Player connected:', socket.id);

    const leaderboard = db.getLeaderboard();
    socket.emit('leaderboard_update', leaderboard);

    socket.on('game_started', (gameData) => {
      io.emit('new_game', {
        playerName: gameData.playerName,
        timestamp: new Date()
      });
    });

    socket.on('game_finished', (gameData) => {
      io.emit('game_finished', gameData);
      const leaderboard = db.getLeaderboard();
      io.emit('leaderboard_update', leaderboard);
    });

    socket.on('disconnect', () => {
      console.log('Player disconnected:', socket.id);
    });
  });
}

function updateLeaderboard(playerName, score, io) {
  const leaderboard = db.getLeaderboard();
  io.emit('leaderboard_update', leaderboard);
}

module.exports = {
  initWebSocket,
  updateLeaderboard
};