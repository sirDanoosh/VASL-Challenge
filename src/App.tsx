import Board from "./components/Board";
import GameStatus from "./components/GameStatus";

const App = () => {
  return (
    <div
      className={
        "text-center bg-gray-900 h-screen text-white flex flex-col items-center justify-center"
      }
    >
      <div className="flex flex-col gap-y-10">
        <GameStatus />
        <Board />
      </div>
    </div>
  );
};

export default App;
