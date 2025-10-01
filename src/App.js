import React, { useState } from "react";
import LoginForm from "./components/LoginForm";
import Minesweeper from "./components/Minesweeper";
import "./App.css";

function App() {
  const [players, setPlayers] = useState([]);
  const [gameStarted, setGameStarted] = useState(false);

  const handleLogin = (playerNames) => {
    setPlayers(playerNames);
    setGameStarted(true);
  };

  const restartGame = () => {
    setPlayers([]);
    setGameStarted(false);
  };

  return (
    <div className="App">
      {!gameStarted ? (
        <LoginForm onLogin={handleLogin} />
      ) : (
        <Minesweeper players={players} onRestart={restartGame} />
      )}
    </div>
  );
}

export default App;
