import { useGameStore } from "../store/gameStore";
import type { Cell as CellType } from "../@types/Game";

interface Props {
  value: CellType;
  index: number;
}

export default function Cell({ value, index }: Props) {
  const makeMove = useGameStore((s) => s.makeMove);

  return (
    <button
      onClick={() => makeMove(index)}
      className="
        w-32 h-32
        border border-gray-300
        flex items-center justify-center
        text-4xl font-bold
        hover:bg-gray-300
        transition
      "
    >
      {value}
    </button>
  );
}
