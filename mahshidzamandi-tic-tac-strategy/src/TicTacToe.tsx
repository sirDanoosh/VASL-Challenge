import React, { useState } from "react";
import { Cell, Player, Winner } from "./meta/types";
import "./assets/TicTacToe.scss"
import { GameStatus } from "./components/GameStatus";
import { Board } from "./components/Board";
import { ResetButton } from "./components/ResetButton";
import { checkWin, generateNewBoard } from "./meta/utils";

export default function TicTacToe() {
  const [board, setBoard] = useState<Cell[]>(generateNewBoard());
  const [currentPlayer, setCurrentPlayer] = useState<Player>("X");
  const [turn, setTurn] = useState(1);
  const [winner, setWinner] = useState<Winner>(null);
  const [winningLine, setWinningLine] = useState<number[] | null>(null);

  const handleCellClick = (id: number) => {
    if (winner) return;

    const newBoard = board.map(c => ({ ...c }));
    const cell = newBoard[id];
    if (cell.value) return;

    cell.value = currentPlayer;
    cell.turn = turn;

    const playerMarks = newBoard.filter(c => c.value === currentPlayer).sort((a, b) => (a.turn! - b.turn!));

    if (playerMarks.length > 3) {
      const oldest = playerMarks[0];
      newBoard[oldest.id] = { ...oldest, value: null, turn: null };
    }

    const win = checkWin(newBoard);
    if (win) {
      setWinner(win.player);
      setWinningLine(win.line);
    } else if (turn === 20) {
      setWinner("Draw");
    }

    setBoard(newBoard);
    setTurn(prev => prev + 1);
    setCurrentPlayer(prev => prev === "X" ? "O" : "X");
  };

  const reset = () => {
    setBoard(generateNewBoard());
    setCurrentPlayer("X");
    setTurn(1);
    setWinner(null);
    setWinningLine(null);
  };

  return (
    <div className="game-container">
      <h1 className="game-title">Tic-Tac-Toe</h1>
      <GameStatus winner={winner} turn={turn} currentPlayer={currentPlayer} />
      <Board board={board} winningLine={winningLine} handleCellClick={handleCellClick} isDisabled={winner === "Draw"} />
      <ResetButton onClick={reset} />
    </div>
  );
}
