import React, { useState } from 'react';
import './TicTacToe.css';
import circle_icon from '../Assets/circule.png';
import cross_icon from '../Assets/cross.png';

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill("")); 
  const [isXTurn, setIsXTurn] = useState(true);
  const [lock, setLock] = useState(false);
  const [winner, setWinner] = useState(null); // winner store karega

  const toggle = (index) => {
    if (lock || board[index] !== "" || winner) return; 
    const newBoard = [...board];
    newBoard[index] = isXTurn ? "X" : "O";
    setBoard(newBoard);
    setIsXTurn(!isXTurn);

    checkWinner(newBoard);
  };

  const checkWinner = (board) => {
    const winPatterns = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let pattern of winPatterns) {
      const [a, b, c] = pattern;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        setLock(true);
        setWinner(board[a]); // winner set karo
        return;
      }
    }

    if (!board.includes("")) {
      setLock(true);
      setWinner("Draw"); // draw condition
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(""));
    setIsXTurn(true);
    setLock(false);
    setWinner(null); // winner reset
  };

  return (
    <div className="container">
      {!winner ? (
        <>
          <h1 className="title">
            Tic Tac Toe Game In <span>React</span>
          </h1>

          <div className="board">
            {board.map((value, index) => (
              <div
                key={index}
                className="boxes"
                onClick={() => toggle(index)}
              >
                {value === "X" && <img src={cross_icon} alt="X" />}
                {value === "O" && <img src={circle_icon} alt="O" />}
              </div>
            ))}
          </div>

          <button className="reset" onClick={resetGame}>
            Reset
          </button>
        </>
      ) : (
        <div className="winner-message">
          {winner === "Draw" ? (
            <h2>It's a Draw!</h2>
          ) : (
            <h2>🎉 Congratulations! {winner} Wins! 🎉</h2>
          )}
          <button className="reset" onClick={resetGame}>
            Play Again
          </button>
        </div>
      )}
    </div>
  );
};

export default TicTacToe;
