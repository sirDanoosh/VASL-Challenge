import { BoardProps } from "../meta/types";
import { Cells } from "./Cells";
import { GridLines } from "./GridLines";

export const Board: React.FC<BoardProps> = ({ board, winningLine, handleCellClick, isDisabled }) => (
  <div className="board">
    <div className={`board ${isDisabled ? "disabled" : ""}`}>
      <GridLines />
    </div>
    <Cells board={board} winningLine={winningLine} handleCellClick={handleCellClick} isDisabled={isDisabled} />
  </div>
);