import { Player } from "../meta/types";

export const GameStatus: React.FC<{ winner: Player | 'Draw' | null, turn: number, currentPlayer: Player }> = ({ winner, turn, currentPlayer }) => (
  <div className="game-status">
    {winner ? (winner === 'Draw' ? 'Draw!' : `Winner: ${winner}`) : `Turn ${turn} — ${currentPlayer}`}
  </div>
);