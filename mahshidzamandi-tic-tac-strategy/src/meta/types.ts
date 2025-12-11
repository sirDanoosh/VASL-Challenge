
export type Player = "X" | "O";

export type Winner = Player | "Draw" | null;


export type Cell = {
  id: number;
  value: Player | null;
  turn: number | null;
};

type CellType = {
  id: number;
  value: Player | null;
  turn: number | null;
};

export type CellButtonProps = {
  value: Player | null;
  onClick: () => void;
  isWinning: boolean;
};

export type BoardProps = {
  board: CellType[];
  winningLine: number[] | null;
  handleCellClick: (id: number) => void;
  isDisabled: boolean;
};