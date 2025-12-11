import { BoardProps } from "../meta/types";
import { CellButton } from "./CellButton";

export const Cells: React.FC<BoardProps> = ({ board, winningLine, handleCellClick }) => {
  return (
    <div className="cells">
      {board.map((cell) => (
        <CellButton
          key={cell.id}
          value={cell.value}
          onClick={() => handleCellClick(cell.id)}
          isWinning={!!winningLine?.includes(cell.id)}
        />
      ))}
    </div>
  );
};