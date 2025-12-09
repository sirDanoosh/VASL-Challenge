"use client";
import { useGame } from "@/context/GameContext";
import {
  FaceFrownIcon,
  FaceSmileIcon,
  StarIcon,
} from "@heroicons/react/24/solid";

export const FaceButton = () => {
  const { state, dispatch } = useGame();

  const getIcon = () => {
    switch (state.status) {
      case "won":
        return <StarIcon className="h-8 w-8 text-green-600" />;
      case "lost":
        return <FaceFrownIcon className="h-8 w-8 text-red-600" />;
      default:
        return <FaceSmileIcon className="h-8 w-8 text-yellow-600" />;
    }
  };

  return (
    <button
      onClick={() => dispatch({ type: "RESET" })}
      className="p-2 rounded hover:bg-gray-100"
      aria-label="Reset game"
    >
      {getIcon()}
    </button>
  );
};
