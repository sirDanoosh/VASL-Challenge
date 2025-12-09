import { useGameStore } from "../store/gameStore";

export default function GameStatus() {
  const { currentPlayer, winner, reset } = useGameStore();

  return (
    <div className="text-center space-y-4">
      <div className="text-xl">
        {winner
          ? winner === "Draw"
            ? "🤝 Draw!"
            : `🏆 Winner: ${winner}`
          : `Turn: ${currentPlayer}`}
      </div>

      <button
        onClick={reset}
        className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
      >
        Restart
      </button>
    </div>
  );
}
