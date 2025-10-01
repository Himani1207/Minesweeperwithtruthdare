import React, { useState } from 'react';

function LoginForm({ onLogin }) {
  const [player1, setPlayer1] = useState('');
  const [player2, setPlayer2] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (player1.trim() && player2.trim()) {
      onLogin([player1, player2]);
    } else {
      alert('Please enter both player names!');
    }
  };

  return (
    <div className="login-container">
      <h2>Enter Player Names</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Player 1"
          value={player1}
          onChange={(e) => setPlayer1(e.target.value)}
          required
        />
        <br />
        <input
          type="text"
          placeholder="Player 2"
          value={player2}
          onChange={(e) => setPlayer2(e.target.value)}
          required
        />
        <br />
        <button type="submit">Start Game</button>
      </form>
    </div>
  );
}

export default LoginForm;
