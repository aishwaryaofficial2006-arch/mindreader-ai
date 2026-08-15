import React from 'react';

export default function Leaderboard({ leaderboard }) {
  return (
    <div className="leaderboard">
      <h3>🏆 Top Players</h3>
      <div className="leaderboard-list">
        {leaderboard && leaderboard.length > 0 ? (
          leaderboard.map((player, idx) => (
            <div key={idx} className="leaderboard-item">
              <span className="rank">#{idx + 1}</span>
              <span className="name">{player.playerName}</span>
              <span className="score">{player.bestScore} questions</span>
              <span className="medal">
                {idx === 0 && '🥇'}
                {idx === 1 && '🥈'}
                {idx === 2 && '🥉'}
              </span>
            </div>
          ))
        ) : (
          <p className="no-scores">No scores yet. Be first!</p>
        )}
      </div>
    </div>
  );
}