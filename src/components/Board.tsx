import { useGameStore } from "../store/gameStore";
import Cell from "./Cell";

const Board = () => {
  const board = useGameStore((s) => s.board);

  return (
    <div className="grid grid-cols-3 gap-2">
      {board.map((cell, i) => (
        <Cell key={i} value={cell} index={i} />
      ))}
    </div>
  );
};

export default Board;
