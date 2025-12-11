import { CellButtonProps } from "../meta/types";

export const CellButton: React.FC<CellButtonProps> = ({ value, onClick, isWinning }) => {
  return (
    <button
      onClick={onClick}
      className={`cell-button ${isWinning ? 'win' : ''}`}
    >
      {value}
    </button>
  );
};