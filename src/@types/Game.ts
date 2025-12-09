export type Player = "X" | "O";
export type Cell = Player | null;

export interface GameState {
  board: Cell[];
  currentPlayer: Player;
  winner: Player | "Draw" | null;

  moves: Record<Player, number[]>;
  makeMove: (index: number) => void;
  reset: () => void;
}
