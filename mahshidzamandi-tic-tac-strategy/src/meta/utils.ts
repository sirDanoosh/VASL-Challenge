import { lines } from "./constants";
import { Cell } from "./types";

export function generateNewBoard(): Cell[] {
  return Array.from({ length: 9 }, (_, i) => ({ id: i, value: null, turn: null }));
}


export const checkWin = (board: Cell[]) => {
  for (const [a, b, c] of lines) {
    if (board[a].value && board[a].value === board[b].value && board[a].value === board[c].value) {
      return { player: board[a].value, line: [a, b, c] };
    }
  }
  return null;
};