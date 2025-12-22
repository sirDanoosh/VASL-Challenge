import { useState } from "react";
import Button from "../../../../shares/button";
import ScoreBoard from "../../../../shares/scoreBoard";
import GameTable from "../gameTable/gameTable";
import MenuIcon from "../../../../icons/menuIcon";
import type { Iobject } from "../../../../types/playersTypes";
interface Imobile {
  currentPlayer: "X" | "O";
  setCurrentPlayer: React.Dispatch<React.SetStateAction<"X" | "O">>;
  playersMovement: Iobject;
  setPlayersMovement: React.Dispatch<React.SetStateAction<Iobject>>;
  draw: number[];
  setDraw: React.Dispatch<React.SetStateAction<number[]>>;
  winner: { X: number; O: number };
  setWinner: React.Dispatch<React.SetStateAction<{ X: number; O: number }>>;
  newGameButton: () => void;
}
const MobileMode = ({
  currentPlayer,
  setCurrentPlayer,
  playersMovement,
  setPlayersMovement,
  draw,
  setDraw,
  winner,
  setWinner,
  newGameButton,
}: Imobile) => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <>
      <div className=" xs:flex md:hidden w-full h-full flex-col  gap-5 ">
        <div className="w-full flex justify-between items-center">
          <Button
            type="reset"
            className={` text-amber-400 m-0 `}
            onClick={newGameButton}
          >
            new game
          </Button>
          <div className="relative">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${
                !isOpen
                  ? "bg-amber-500  rounded-[10px] text-[960000e8]"
                  : "text-amber-500 "
              } transition-all duration-200`}
            >
              <MenuIcon />
            </button>
            {!isOpen && (
              <div
                className={`bg-[#ff6600]  absolute ${
                  isOpen ? " transition-all duration-300" : ""
                } right-0 flex flex-col rounded-[20px] p-3`}
              >
                <Button className={``}>docs</Button>
                <Button className={``}>play</Button>
                <Button className={``}>about us</Button>
              </div>
            )}
          </div>
        </div>
        <div className="w-full h-auto flex flex-col justify-between items-center gap-[18px]">
          <GameTable
            currentPlayer={currentPlayer}
            setCurrentPlayer={setCurrentPlayer}
            playersMovement={playersMovement}
            setPlayersMovement={setPlayersMovement}
            draw={draw}
            setDraw={setDraw}
            winner={winner}
            setWinner={setWinner}
          />
          <ScoreBoard
            mode="left"
            className={`${
              currentPlayer === "X"
                ? "border-4 flex border-green-700"
                : "hidden"
            }`}
          >
            <span className="w-[60%] capitalize text-blue-900">
              Player 1 <span className="uppercase">score</span>
            </span>
            <span className=" text-[50px]">{winner.X}</span>
          </ScoreBoard>
          <ScoreBoard
            mode="right"
            className={`${
              currentPlayer === "O"
                ? "border-4 flex border-green-700"
                : "hidden"
            } `}
          >
            <span className="w-[60%] capitalize text-red-900">
              Player 2 <span className="uppercase">score</span>
            </span>
            <span className=" text-[50px]">{winner.X}</span>
          </ScoreBoard>
        </div>
      </div>
    </>
  );
};

export default MobileMode;
