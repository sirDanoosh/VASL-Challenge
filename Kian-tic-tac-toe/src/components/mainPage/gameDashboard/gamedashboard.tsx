import { useState } from "react";
import MobileMode from "./mobileMode/mobileMode";
import DesktopMode from "./desktopMode/desktopMode";

const Gamedashboard = () => {
  const [currentPlayer, setCurrentPlayer] = useState<"X" | "O">("X");
  const [playersMovement, setPlayersMovement] = useState<{
    X: string[];
    O: string[];
  }>({
    X: [],
    O: [],
  });
  const [draw, setDraw] = useState<number[]>([]);
  const [winner, setWinner] = useState({ X: 0, O: 0 });

  function newGameButton() {
    setPlayersMovement({
      X: [],
      O: [],
    });
    setCurrentPlayer("X");
    setWinner({
      X: 0,
      O: 0,
    });
    setDraw([]);
  }
  return (
    <>
      {/* mobile mode */}
      <MobileMode
        newGameButton={newGameButton}
        currentPlayer={currentPlayer}
        setCurrentPlayer={setCurrentPlayer}
        playersMovement={playersMovement}
        setPlayersMovement={setPlayersMovement}
        draw={draw}
        setDraw={setDraw}
        winner={winner}
        setWinner={setWinner}
      />
      {/* desktop mode */}
      <DesktopMode
        newGameButton={newGameButton}
        currentPlayer={currentPlayer}
        setCurrentPlayer={setCurrentPlayer}
        playersMovement={playersMovement}
        setPlayersMovement={setPlayersMovement}
        draw={draw}
        setDraw={setDraw}
        winner={winner}
        setWinner={setWinner}
      />
    </>
  );
};

export default Gamedashboard;
