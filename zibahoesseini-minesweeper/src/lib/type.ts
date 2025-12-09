export type Difficulty = "beginner" | "intermediate" | "expert" | "custom";

export interface Settings {
  rows: number;
  cols: number;
  mines: number;
}

export interface CellType {
  id: number; // unique identifier (row * cols + col)
  row: number; // row index (0‑based)
  col: number; // column index (0‑based)
  isMine: boolean; // true if a mine is placed here
  isRevealed: boolean; // true if the cell has been uncovered
  isFlagged: boolean; // true if the player placed a flag
  adjacentMines: number;
}

export interface Board {
  cells: CellType[]; // flat array for easy mapping
  rows: number;
  cols: number;
  mines: number;
  version: number;
}

export interface GameState {
  board: Board | null;
  status: "idle" | "playing" | "won" | "lost";
  elapsed: number; // seconds
  flagsPlaced: number;
  moves: number; // number of left‑click reveals
  settings: Settings;
}

