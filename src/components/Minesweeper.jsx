// // import React, { useState } from "react";
// // import TruthDareModal from "./TruthDareModal";
// // import WinnerModal from "./WinnerModal"; // 👈 import new modal

// // const BOARD_SIZE = 5;
// // const MINES_COUNT = 5;

// // function generateBoard() {
// //   let board = Array(BOARD_SIZE)
// //     .fill(null)
// //     .map(() => Array(BOARD_SIZE).fill(0));

// //   // Place mines
// //   let mines = 0;
// //   while (mines < MINES_COUNT) {
// //     let x = Math.floor(Math.random() * BOARD_SIZE);
// //     let y = Math.floor(Math.random() * BOARD_SIZE);
// //     if (board[x][y] === 0) {
// //       board[x][y] = "M";
// //       mines++;
// //     }
// //   }

// //   // Add numbers (1-3 max for safe cells)
// //   for (let i = 0; i < BOARD_SIZE; i++) {
// //     for (let j = 0; j < BOARD_SIZE; j++) {
// //       if (board[i][j] === "M") continue;

// //       let mineCount = 0;
// //       for (let dx = -1; dx <= 1; dx++) {
// //         for (let dy = -1; dy <= 1; dy++) {
// //           let ni = i + dx, nj = j + dy;
// //           if (
// //             ni >= 0 && nj >= 0 &&
// //             ni < BOARD_SIZE && nj < BOARD_SIZE &&
// //             board[ni][nj] === "M"
// //           ) {
// //             mineCount++;
// //           }
// //         }
// //       }
// //       board[i][j] = Math.min(mineCount, 3); // max 3 only
// //     }
// //   }

// //   return board;
// // }

// // function Minesweeper({ players, onRestart }) {
// //   const [board, setBoard] = useState(generateBoard());
// //   const [revealed, setRevealed] = useState(
// //     Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(false))
// //   );
// //   const [currentPlayer, setCurrentPlayer] = useState(0);
// //   const [scores, setScores] = useState([0, 0]);
// //   const [showModal, setShowModal] = useState(false);
// //   const [winner, setWinner] = useState(null); // 👈 track winner

// //   const handleCellClick = (x, y) => {
// //     if (revealed[x][y] || winner) return; // disable after winner
// //     let newRevealed = [...revealed];
// //     newRevealed[x][y] = true;
// //     setRevealed(newRevealed);

// //     if (board[x][y] === "M") {
// //       setShowModal(true);
// //     } else {
// //       setCurrentPlayer((prev) => (prev === 0 ? 1 : 0));
// //     }
// //   };

// //   const handleAnswer = () => {
// //     let newScores = [...scores];
// //     newScores[currentPlayer] += 1;
// //     setScores(newScores);
// //     setShowModal(false);

// //     if (newScores[currentPlayer] >= 3) {
// //       setWinner(players[currentPlayer]); // 👈 show winner modal
// //     } else {
// //       setCurrentPlayer((prev) => (prev === 0 ? 1 : 0));
// //     }
// //   };

// //   const handleExit = () => {
// //     setWinner(null);
// //     onRestart(); // 👈 exit = restart game
// //   };

// //   return (
// //     <div className="game-container">
// //       <h2>Minesweeper Truth & Dare</h2>
// //       {!winner && <p>Current Player: {players[currentPlayer]}</p>}
// //       <p>
// //         {players[0]}: {scores[0]} points | {players[1]}: {scores[1]} points
// //       </p>

// //       <div
// //         style={{
// //           display: "grid",
// //           gridTemplateColumns: `repeat(${BOARD_SIZE}, 50px)`,
// //           justifyContent: "center",
// //         }}
// //       >
// //         {board.map((row, i) =>
// //           row.map((cell, j) => (
// //             <button
// //               key={`${i}-${j}`}
// //               onClick={() => handleCellClick(i, j)}
// //               style={{
// //                 width: "50px",
// //                 height: "50px",
// //                 margin: "2px",
// //                 fontWeight: "bold",
// //                 fontSize: "18px",
// //                 background: revealed[i][j] ? "#eee" : "#777",
// //                 color:
// //                   cell === 1 ? "blue" :
// //                   cell === 2 ? "green" :
// //                   cell === 3 ? "red" : "black"
// //               }}
// //             >
// //               {revealed[i][j]
// //                 ? cell === "M"
// //                   ? "🚩"
// //                   : cell > 0
// //                   ? cell
// //                   : ""
// //                 : ""}
// //             </button>
// //           ))
// //         )}
// //       </div>

// //       <br />
// //       <button onClick={onRestart}>Restart</button>

// //       {/* Truth or Dare Modal */}
// //       {showModal && (
// //         <TruthDareModal
// //           onClose={() => setShowModal(false)}
// //           onAnswer={handleAnswer}
// //           currentPlayer={players[currentPlayer]}
// //         />
// //       )}

// //       {/* Winner Modal */}
// //       {winner && (
// //         <WinnerModal
// //           show={true}
// //           message={`🎉 ${winner} wins the game!`}
// //           onClose={handleExit}
// //         />
// //       )}
// //     </div>
// //   );
// // }

// // export default Minesweeper;

// // Minesweeper.js
import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import TruthDareModal from './TruthDareModal';
import WinnerModal from './WinnerModal';

const BOARD_SIZE = 5;
const MINES_COUNT = 5;

// backend base URL (change port if your backend uses a different port)
const API = axios.create({
  baseURL: 'http://localhost:8080',
});

function mapServerBoardToClient(serverBoard) {
  // serverBoard is an array of rows of Cell objects { mine, revealed, flagged, adjacentMines }
  return serverBoard.map((row) =>
    row.map((cell) => (cell.mine ? 'M' : cell.adjacentMines))
  );
}

function mapServerRevealed(serverBoard) {
  return serverBoard.map((row) => row.map((cell) => !!cell.revealed));
}

function Minesweeper({ players, onRestart }) {
  const [board, setBoard] = useState(
    Array(BOARD_SIZE)
      .fill(null)
      .map(() => Array(BOARD_SIZE).fill(0))
  );
  const [revealed, setRevealed] = useState(
    Array(BOARD_SIZE)
      .fill(null)
      .map(() => Array(BOARD_SIZE).fill(false))
  );
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [scores, setScores] = useState([0, 0]);
  const [showModal, setShowModal] = useState(false);
  const [winner, setWinner] = useState(null);

  // start game on mount or restart
  const startGame = useCallback(async () => {
    try {
      // call backend start endpoint (POST) with rows, cols, mines
      await API.post('/game/start', null, {
        params: { rows: BOARD_SIZE, cols: BOARD_SIZE, mines: MINES_COUNT },
      });

      // then fetch board
      const resp = await API.get('/game/board');
      const serverBoard = resp.data;
      setBoard(mapServerBoardToClient(serverBoard));
      setRevealed(mapServerRevealed(serverBoard));

      // reset local game state
      setCurrentPlayer(0);
      setScores([0, 0]);
      setShowModal(false);
      setWinner(null);
    } catch (err) {
      console.error('startGame error:', err);
      // fallback to local generation if backend fails (keeps app usable)
      // but we try to keep behavior same: simple fallback
      alert(
        'Could not start game on backend — check server. Using local fallback.'
      );
    }
  }, []);

  useEffect(() => {
    startGame();
  }, [startGame]);

  // refresh board state from server
  const refreshBoardFromServer = async () => {
    try {
      const resp = await API.get('/game/board');
      const serverBoard = resp.data;
      setBoard(mapServerBoardToClient(serverBoard));
      setRevealed(mapServerRevealed(serverBoard));
      return serverBoard;
    } catch (err) {
      console.error('refreshBoardFromServer error:', err);
      return null;
    }
  };

  // const handleCellClick = async (x, y) => {
  //   if (revealed[x][y] || winner) return;

  //   try {
  //     // Tell backend we revealed this cell
  //     await API.post('/game/reveal', null, { params: { row: x, col: y } });

  //     // refresh board to get updated revealed flags/mines/adjacent counts
  //     const serverBoard = await refreshBoardFromServer();
  //     if (!serverBoard) {
  //       // fallback: locally reveal that single cell to preserve UX
  //       const newRevealed = revealed.map((r) => [...r]);
  //       newRevealed[x][y] = true;
  //       setRevealed(newRevealed);
  //       setCurrentPlayer((prev) => (prev === 0 ? 1 : 0));
  //       return;
  //     }

  //     const cell = serverBoard[x][y];

  //     if (cell.mine) {
  //       // hit mine -> show Truth/Dare modal
  //       // call scoring backend endpoint to register a mine hit
  //       try {
  //         await API.post('/game/hitMine');
  //       } catch (e) {
  //         console.warn('hitMine scoring endpoint failed:', e);
  //       }
  //       setShowModal(true);
  //     } else {
  //       // safe cell opened -> increment backend score (openSafeCell)
  //       try {
  //         await API.post('/game/openSafeCell');
  //       } catch (e) {
  //         console.warn('openSafeCell scoring endpoint failed:', e);
  //       }

  //       // switch player
  //       setCurrentPlayer((prev) => (prev === 0 ? 1 : 0));
  //     }
  //   } catch (err) {
  //     console.error('handleCellClick error:', err);
  //   }
  // };
  const handleCellClick = async (x, y) => {
    if (revealed[x][y] || winner) return;

    // 1️⃣ Optimistically update local UI
    const newRevealed = revealed.map((r) => [...r]);
    newRevealed[x][y] = true;
    setRevealed(newRevealed);

    try {
      // 2️⃣ Tell backend we revealed this cell
      await API.post('/game/reveal', null, { params: { row: x, col: y } });

      // 3️⃣ Refresh from server (to stay in sync)
      const serverBoard = await refreshBoardFromServer();
      if (!serverBoard) return;

      const cell = serverBoard[x][y];

      if (cell.mine) {
        await API.post('/game/hitMine').catch(() => {});
        setShowModal(true);
      } else {
        await API.post('/game/openSafeCell').catch(() => {});
        setCurrentPlayer((prev) => (prev === 0 ? 1 : 0));
      }
    } catch (err) {
      console.error('handleCellClick error:', err);
    }
  };

  const handleAnswer = async () => {
    // local scoring increments (keeps previous behavior)
    let newScores = [...scores];
    newScores[currentPlayer] += 1;
    setScores(newScores);
    setShowModal(false);

    // if score threshold reached -> call backend winGame
    if (newScores[currentPlayer] >= 3) {
      setWinner(players[currentPlayer]);
      try {
        await API.post('/game/winGame');
      } catch (e) {
        console.warn('winGame scoring endpoint failed:', e);
      }
      return;
    }

    // otherwise switch player
    setCurrentPlayer((prev) => (prev === 0 ? 1 : 0));
  };

  const handleExit = () => {
    setWinner(null);
    onRestart();
    startGame();
  };

  return (
    <div className="game-container">
      <h2>Minesweeper Truth & Dare</h2>
      {!winner && <p>Current Player: {players[currentPlayer]}</p>}
      <p>
        {players[0]}: {scores[0]} points | {players[1]}: {scores[1]} points
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${BOARD_SIZE}, 50px)`,
          justifyContent: 'center',
        }}
      >
        {board.map((row, i) =>
          row.map((cell, j) => (
            <button
              key={`${i}-${j}`}
              onClick={() => handleCellClick(i, j)}
              style={{
                width: '50px',
                height: '50px',
                margin: '2px',
                fontWeight: 'bold',
                fontSize: '18px',
                background: revealed[i][j] ? '#eee' : '#777',
                color:
                  cell === 1
                    ? 'blue'
                    : cell === 2
                    ? 'green'
                    : cell === 3
                    ? 'red'
                    : 'black',
              }}
            >
              {revealed[i][j]
                ? cell === 'M'
                  ? '🚩'
                  : cell > 0
                  ? cell
                  : ''
                : ''}
            </button>
          ))
        )}
      </div>

      <br />
      <button
        onClick={() => {
          startGame();
          if (onRestart) onRestart();
        }}
      >
        Restart
      </button>

      {/* Truth or Dare Modal */}
      {showModal && (
        <TruthDareModal
          onClose={() => setShowModal(false)}
          onAnswer={handleAnswer}
          currentPlayer={players[currentPlayer]}
        />
      )}

      {/* Winner Modal */}
      {winner && (
        <WinnerModal
          show={true}
          message={`🎉 ${winner} wins the game!`}
          onClose={handleExit}
        />
      )}
    </div>
  );
}

export default Minesweeper;

// // Minesweeper.js
// // import React, { useEffect, useState, useCallback } from 'react';
// // import axios from 'axios';
// // import TruthDareModal from './TruthDareModal';
// // import WinnerModal from './WinnerModal';

// // const BOARD_SIZE = 5;
// // const MINES_COUNT = 5;

// // // backend base URL (change port if your backend uses a different port)
// // const API = axios.create({
// //   baseURL: 'http://localhost:8080',
// // });

// // function mapServerBoardToClient(serverBoard) {
// //   return serverBoard.map((row) =>
// //     row.map((cell) => (cell.mine ? 'M' : cell.adjacentMines))
// //   );
// // }

// // function mapServerRevealed(serverBoard) {
// //   return serverBoard.map((row) => row.map((cell) => !!cell.revealed));
// // }

// // function Minesweeper({ players, onRestart }) {
// //   const [board, setBoard] = useState(
// //     Array(BOARD_SIZE)
// //       .fill(null)
// //       .map(() => Array(BOARD_SIZE).fill(0))
// //   );
// //   const [revealed, setRevealed] = useState(
// //     Array(BOARD_SIZE)
// //       .fill(null)
// //       .map(() => Array(BOARD_SIZE).fill(false))
// //   );
// //   const [currentPlayer, setCurrentPlayer] = useState(0);
// //   const [scores, setScores] = useState([0, 0]);
// //   const [showModal, setShowModal] = useState(false);
// //   const [modalType, setModalType] = useState(null); // 👈 track selected type
// //   const [winner, setWinner] = useState(null);

// //   const startGame = useCallback(async () => {
// //     try {
// //       await API.post('/game/start', null, {
// //         params: { rows: BOARD_SIZE, cols: BOARD_SIZE, mines: MINES_COUNT },
// //       });

// //       const resp = await API.get('/game/board');
//       const serverBoard = resp.data;
//       setBoard(mapServerBoardToClient(serverBoard));
//       setRevealed(mapServerRevealed(serverBoard));

//       setCurrentPlayer(0);
//       setScores([0, 0]);
//       setShowModal(false);
//       setModalType(null);
//       setWinner(null);
//     } catch (err) {
//       console.error('startGame error:', err);
//       alert('Could not start game on backend — check server. Using local fallback.');
//     }
//   }, []);

//   useEffect(() => {
//     startGame();
//   }, [startGame]);

//   const refreshBoardFromServer = async () => {
//     try {
//       const resp = await API.get('/game/board');
//       const serverBoard = resp.data;
//       setBoard(mapServerBoardToClient(serverBoard));
//       setRevealed(mapServerRevealed(serverBoard));
//       return serverBoard;
//     } catch (err) {
//       console.error('refreshBoardFromServer error:', err);
//       return null;
//     }
//   };

//   const handleCellClick = async (x, y) => {
//     if (revealed[x][y] || winner) return;

//     const newRevealed = revealed.map((r) => [...r]);
//     newRevealed[x][y] = true;
//     setRevealed(newRevealed);

//     try {
//       await API.post('/game/reveal', null, { params: { row: x, col: y } });

//       const serverBoard = await refreshBoardFromServer();
//       if (!serverBoard) return;

//       const cell = serverBoard[x][y];

//       if (cell.mine) {
//         await API.post('/game/hitMine').catch(() => {});
//         // 👇 instead of directly opening modal, ask player choice
//         setShowModal(true);
//         setModalType(null); // let player choose truth/dare
//       } else {
//         await API.post('/game/openSafeCell').catch(() => {});
//         setCurrentPlayer((prev) => (prev === 0 ? 1 : 0));
//       }
//     } catch (err) {
//       console.error('handleCellClick error:', err);
//     }
//   };

//   const handleAnswer = async () => {
//     let newScores = [...scores];
//     newScores[currentPlayer] += 1;
//     setScores(newScores);
//     setShowModal(false);
//     setModalType(null);

//     if (newScores[currentPlayer] >= 3) {
//       setWinner(players[currentPlayer]);
//       try {
//         await API.post('/game/winGame');
//       } catch (e) {
//         console.warn('winGame scoring endpoint failed:', e);
//       }
//       return;
//     }

//     setCurrentPlayer((prev) => (prev === 0 ? 1 : 0));
//   };

//   const handleExit = () => {
//     setWinner(null);
//     onRestart();
//     startGame();
//   };

//   return (
//     <div className="game-container">
//       <h2>Minesweeper Truth & Dare</h2>
//       {!winner && <p>Current Player: {players[currentPlayer]}</p>}
//       <p>
//         {players[0]}: {scores[0]} points | {players[1]}: {scores[1]} points
//       </p>

//       <div
//         style={{
//           display: 'grid',
//           gridTemplateColumns: `repeat(${BOARD_SIZE}, 50px)`,
//           justifyContent: 'center',
//         }}
//       >
//         {board.map((row, i) =>
//           row.map((cell, j) => (
//             <button
//               key={`${i}-${j}`}
//               onClick={() => handleCellClick(i, j)}
//               style={{
//                 width: '50px',
//                 height: '50px',
//                 margin: '2px',
//                 fontWeight: 'bold',
//                 fontSize: '18px',
//                 background: revealed[i][j] ? '#eee' : '#777',
//                 color:
//                   cell === 1
//                     ? 'blue'
//                     : cell === 2
//                     ? 'green'
//                     : cell === 3
//                     ? 'red'
//                     : 'black',
//               }}
//             >
//               {revealed[i][j]
//                 ? cell === 'M'
//                   ? '🚩'
//                   : cell > 0
//                   ? cell
//                   : ''
//                 : ''}
//             </button>
//           ))
//         )}
//       </div>

//       <br />
//       <button
//         onClick={() => {
//           startGame();
//           if (onRestart) onRestart();
//         }}
//       >
//         Restart
//       </button>

//       {/* Truth or Dare Modal */}
//       {showModal && !modalType && (
//         <div className="modal">
//           <h3>{players[currentPlayer]}, choose:</h3>
//           <button onClick={() => setModalType('truth')}>Truth</button>
//           <button onClick={() => setModalType('dare')}>Dare</button>
//           <button onClick={() => setShowModal(false)}>Close</button>
//         </div>
//       )}

//       {showModal && modalType && (
//         <TruthDareModal
//           selectedType={modalType} // 👈 pass choice here
//           onClose={() => setShowModal(false)}
//           onAnswer={handleAnswer}
//           currentPlayer={players[currentPlayer]}
//         />
//       )}

//       {/* Winner Modal */}
//       {winner && (
//         <WinnerModal
//           show={true}
//           message={`🎉 ${winner} wins the game!`}
//           onClose={handleExit}
//         />
//       )}
//     </div>
//   );
// }

// export default Minesweeper;

// import React, { useState } from 'react';
// import TruthDareModal from './TruthDareModal';
// import WinnerModal from './WinnerModal'; // 👈 import new modal

// const BOARD_SIZE = 5;
// const MINES_COUNT = 5;

// function generateBoard() {
//   let board = Array(BOARD_SIZE)
//     .fill(null)
//     .map(() => Array(BOARD_SIZE).fill(0));

//   // Place mines
//   let mines = 0;
//   while (mines < MINES_COUNT) {
//     let x = Math.floor(Math.random() * BOARD_SIZE);
//     let y = Math.floor(Math.random() * BOARD_SIZE);
//     if (board[x][y] === 0) {
//       board[x][y] = 'M';
//       mines++;
//     }
//   }

//   // Add numbers (1-3 max for safe cells)
//   for (let i = 0; i < BOARD_SIZE; i++) {
//     for (let j = 0; j < BOARD_SIZE; j++) {
//       if (board[i][j] === 'M') continue;
//       let mineCount = 0;
//       for (let dx = -1; dx <= 1; dx++) {
//         for (let dy = -1; dy <= 1; dy++) {
//           let ni = i + dx,
//             nj = j + dy;
//           if (
//             ni >= 0 &&
//             nj >= 0 &&
//             ni < BOARD_SIZE &&
//             nj < BOARD_SIZE &&
//             board[ni][nj] === 'M'
//           ) {
//             mineCount++;
//           }
//         }
//       }
//       board[i][j] = Math.min(mineCount, 3); // max 3 only
//     }
//   }

//   return board;
// }

// function Minesweeper({ players, onRestart }) {
//   const [board, setBoard] = useState(generateBoard());
//   const [revealed, setRevealed] = useState(
//     Array(BOARD_SIZE)
//       .fill(null)
//       .map(() => Array(BOARD_SIZE).fill(false))
//   );
//   const [currentPlayer, setCurrentPlayer] = useState(0);
//   const [scores, setScores] = useState([0, 0]);
//   const [showModal, setShowModal] = useState(false);
//   const [winner, setWinner] = useState(null); // 👈 track winner

//   const handleCellClick = (x, y) => {
//     if (revealed[x][y] || winner) return; // disable after winner

//     let newRevealed = [...revealed];
//     newRevealed[x][y] = true;
//     setRevealed(newRevealed);

//     if (board[x][y] === 'M') {
//       setShowModal(true);
//     } else {
//       setCurrentPlayer((prev) => (prev === 0 ? 1 : 0));
//     }
//   };

//   const handleAnswer = () => {
//     let newScores = [...scores];
//     newScores[currentPlayer] += 1;
//     setScores(newScores);
//     setShowModal(false);

//     if (newScores[currentPlayer] >= 3) {
//       setWinner(players[currentPlayer]); // 👈 show winner modal
//     } else {
//       setCurrentPlayer((prev) => (prev === 0 ? 1 : 0));
//     }
//   };

//   const handleExit = () => {
//     setWinner(null);
//     onRestart(); // 👈 exit = restart game
//   };

//   return (
//     <div className="game-container">
//       <h2>Minesweeper Truth & Dare</h2>
//       {!winner && <p>Current Player: {players[currentPlayer]}</p>}
//       <p>
//         {players[0]}: {scores[0]} points | {players[1]}: {scores[1]} points
//       </p>

//       <div
//         style={{
//           display: 'grid',
//           gridTemplateColumns: `repeat(${BOARD_SIZE}, 50px)`,
//           justifyContent: 'center',
//         }}
//       >
//         {board.map((row, i) =>
//           row.map((cell, j) => (
//             <button
//               key={`${i}-${j}`}
//               onClick={() => handleCellClick(i, j)}
//               style={{
//                 width: '50px',
//                 height: '50px',
//                 margin: '2px',
//                 fontWeight: 'bold',
//                 fontSize: '18px',
//                 background: revealed[i][j] ? '#eee' : '#777',
//                 color:
//                   cell === 1
//                     ? 'blue'
//                     : cell === 2
//                     ? 'green'
//                     : cell === 3
//                     ? 'red'
//                     : 'black',
//               }}
//             >
//               {revealed[i][j]
//                 ? cell === 'M'
//                   ? '🚩'
//                   : cell > 0
//                   ? cell
//                   : ''
//                 : ''}
//             </button>
//           ))
//         )}
//       </div>

//       <br />
//       <button onClick={onRestart}>Restart</button>

//       {/* Truth or Dare Modal */}
//       {showModal && (
//         <TruthDareModal
//           onClose={() => setShowModal(false)}
//           onAnswer={handleAnswer}
//           currentPlayer={players[currentPlayer]}
//         />
//       )}

//       {/* Winner Modal */}
//       {winner && (
//         <WinnerModal
//           show={true}
//           message={`🎉 ${winner} wins the game!`}
//           onClose={handleExit}
//         />
//       )}
//     </div>
//   );
// }

// export default Minesweeper;
