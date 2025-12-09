"use client";

import { useGame } from "@/context/GameContext";

import clsx from "clsx";
import { FlagIcon, MinusIcon } from "@heroicons/react/24/solid";
import {  useRef } from "react";
import { CellType } from "@/lib/type";

interface Props {
  cell: CellType;
}

export const Cell: React.FC<Props> = ({ cell }) => {
  const { dispatch, state } = useGame();

  const handleLeftClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (state.status === "lost" || state.status === "won") return;
    dispatch({
      type: "REVEAL_CELL",
      payload: { row: cell.row, col: cell.col },
    });
  };

  // Right click → flag
  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    if (state.status === "lost" || state.status === "won") return;
    dispatch({
      type: "TOGGLE_FLAG",
      payload: { row: cell.row, col: cell.col },
    });
  };

  // Mobile long‑press fallback
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const handleTouchStart = () => {
    timerRef.current = setTimeout(() => {
      // treat as flag after 600 ms
      dispatch({
        type: "TOGGLE_FLAG",
        payload: { row: cell.row, col: cell.col },
      });
    }, 600);
  };
  const handleTouchEnd = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  const getContent = () => {
    if (!cell.isRevealed) {
      if (cell.isFlagged)
        return <FlagIcon className="h-5 w-5 text-flag-yellow" />;
      return null;
    }

    if (cell.isMine) return <MinusIcon className="h-5 w-5 text-mine-red" />;
    if (cell.adjacentMines > 0) return cell.adjacentMines;
    return null;
  };

  const bgColor = cell.isRevealed
    ? "bg-gray-200"
    : "bg-gray-400 hover:bg-gray-300";

  const textColor =
    cell.isRevealed && cell.adjacentMines > 0
      ? `text-${
          ["blue", "green", "red", "purple", "orange", "teal", "pink", "gray"][
            cell.adjacentMines - 1
          ]
        }-600`
      : "";

  return (
    <button
      onClick={handleLeftClick}
      onContextMenu={handleContextMenu}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={clsx(
        "aspect-square flex items-center justify-center border border-gray-500 select-none",
        bgColor,
        textColor,
        "text-xl font-bold"
      )}
      aria-label={
        cell.isRevealed
          ? cell.isMine
            ? "Mine"
            : `${cell.adjacentMines} adjacent mines`
          : cell.isFlagged
          ? "Flagged"
          : "Hidden cell"
      }
    >
      {getContent()}
    </button>
  );
};
