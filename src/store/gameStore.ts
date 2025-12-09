import { create } from "zustand";
import type { GameState } from "../@types/Game";
import { checkWinner } from "../utils/checkWinner";

const initialBoard = Array(9).fill(null);

export const useGameStore = create<GameState>((set, get) => ({
  board: initialBoard,
  currentPlayer: "X",
  winner: null,

  moves: {
    X: [],
    O: [],
  },

  makeMove: (index) => {
    const { board, currentPlayer, winner, moves } = get();

    if (winner || board[index]) return;

    const nextBoard = [...board];
    const playerMoves = [...moves[currentPlayer]];

    // New move
    playerMoves.push(index);

    if (playerMoves.length > 3) {
      const removedIndex = playerMoves.shift(); // here remove first step
      if (removedIndex !== undefined) {
        nextBoard[removedIndex] = null;
      }
    }

    nextBoard[index] = currentPlayer;

    const result = checkWinner(nextBoard);

    set({
      board: nextBoard,
      currentPlayer: currentPlayer === "X" ? "O" : "X",
      winner: result,
      moves: {
        ...moves,
        [currentPlayer]: playerMoves,
      },
    });
  },

  reset: () =>
    set({
      board: initialBoard,
      currentPlayer: "X",
      winner: null,
      moves: {
        X: [],
        O: [],
      },
    }),
}));
