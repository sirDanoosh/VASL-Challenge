import { useState } from "react";

type Player = "X" | "O" | null;
const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export default function App() {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [xPositions, setXPositions] = useState<number[]>([]);
  const [oPositions, setOPositions] = useState<number[]>([]);
  const [turn, setTurn] = useState(0);

  const checkWinner = (squares: Player[]) => {
    for (const [a, b, c] of WIN_LINES) {
      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        return { winner: squares[a] as "X" | "O", line: [a, b, c] };
      }
    }
    return { winner: null, line: null };
  };

  const { winner, line } = checkWinner(board);
  const isDraw = turn >= 20 && !winner;

  const handleClick = (i: number) => {
    if (board[i] || winner || isDraw) return;

    const newBoard = [...board];
    newBoard[i] = isXNext ? "X" : "O";

    if (isXNext) {
      if (xPositions.length === 3) {
        const oldest = xPositions.shift()!;
        newBoard[oldest] = null;
      }
      setXPositions([...xPositions, i]);
    } else {
      if (oPositions.length === 3) {
        const oldest = oPositions.shift()!;
        newBoard[oldest] = null;
      }
      setOPositions([...oPositions, i]);
    }

    setBoard(newBoard);
    setIsXNext(!isXNext);
    setTurn(turn + 1);
  };

  const reset = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setXPositions([]);
    setOPositions([]);
    setTurn(0);
  };

  return (
    <div className="min-h-screen bg-linear-to-br bg-gray-700 flex items-center justify-center p-4">
      <div className="bg-gray-300 rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <h1 className="text-4xl font-bold text-center mb-6 text-gray-800">
          Tic-Tac Strategy
        </h1>

        <div className="text-center mb-6">
          <p className="text-2xl font-semibold mb-2">
            {winner
              ? `${winner} برنده شد!`
              : isDraw
              ? "مساوی!"
              : `نوبت: ${isXNext ? "X" : "O"}`}
          </p>
          <p className="text-gray-600">حرکت: {turn} از ۲۰</p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          {board.map((cell, i) => (
            <button
              key={i}
              onClick={() => handleClick(i)}
              disabled={!!winner || isDraw}
              className={`
                w-24 h-24 mx-auto text-6xl font-bold rounded-2xl transition-all duration-300 shadow-lg
                ${cell === "X" ? "text-blue-600" : "text-red-600"}
                ${
                  line?.includes(i)
                    ? "bg-yellow-400 animate-pulse ring-4 ring-yellow-500 scale-110"
                    : "bg-gray-50 hover:bg-gray-200 hover:scale-105"
                }
                disabled:cursor-not-allowed
              `}
            >
              {cell}
            </button>
          ))}
        </div>

        {(winner || isDraw) && (
          <button
            onClick={reset}
            className="w-full py-4 bg-linear-to-r bg-gray-700 text-white text-xl font-bold rounded-xl hover:from-purple-700 hover:to-blue-700 transition shadow-lg"
          >
            بازی دوباره
          </button>
        )}
      </div>
    </div>
  );
}
