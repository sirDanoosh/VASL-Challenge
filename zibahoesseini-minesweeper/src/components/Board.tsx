"use client";

import { useGame } from "@/context/GameContext";
import { Cell } from "./Cell";
import clsx from "clsx";

export const Board = () => {
  const { state } = useGame();

  if (!state.board) return null;

  const { rows, cols, cells } = state.board;
  const gridTemplate = `repeat(${cols}, minmax(0, 1fr))`;
  console.log(gridTemplate, "gridTemplate");
  return (
    <div
      className={clsx(
        "grid gap-0.5 mx-auto",
        rows === 9 && cols === 9 && "max-w-[360px]",
        rows === 16 && cols === 30 && "max-w-[960px]",
        rows === 16 && cols === 16 && "max-w-[512px]"
      )}
      style={{ gridTemplateColumns: gridTemplate }}
    >
      {cells.map((cell) => (
        <Cell key={cell.id} cell={cell} />
      ))}
    </div>
  );
};
