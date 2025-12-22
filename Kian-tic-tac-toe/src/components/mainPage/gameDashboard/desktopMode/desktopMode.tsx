import Button from "../../../../shares/button";
import ScoreBoard from "../../../../shares/scoreBoard";
import type { Iobject } from "../../../../types/playersTypes";
import GameTable from "../gameTable/gameTable";
interface Idesktop {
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

const DesktopMode = ({
  currentPlayer,
  setCurrentPlayer,
  playersMovement,
  setPlayersMovement,
  draw,
  setDraw,
  winner,
  setWinner,
  newGameButton,
}: Idesktop) => {
  return (
    <>
      <div className=" md:flex p-5 w-full justify-between  gap-15 h-full flex-col text-white xs:hidden ">
        <div className="bg-[#ff6600] m-auto flex w-[40%] rounded-[20px] p-3">
          <Button className={``}>docs</Button>
          <Button className={``}>play</Button>
          <Button className={``}>about us</Button>
        </div>
        <div className=" flex p-2 w-full gap-10  items-center justify-between text-white">
          <ScoreBoard
            mode="left"
            className={`${
              currentPlayer === "X" && "border-4 border-green-700"
            }`}
          >
            <span className="w-[60%] capitalize text-black">
              Player 1 <span className="uppercase">score</span>
            </span>
            <span className=" text-[50px]">{winner.X}</span>
          </ScoreBoard>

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
            mode="right"
            className={`${
              currentPlayer === "O" && "border-4 border-green-700"
            }`}
          >
            <span className="w-[60%] capitalize text-black">
              player 2 <span className="uppercase">score</span>
            </span>
            <span className="text-[50px]">{winner.O}</span>
          </ScoreBoard>
        </div>
        <Button
          type="reset"
          className={`rounded-[50px]  bg-[#ff6600] w-[15%]`}
          onClick={newGameButton}
        >
          new game
        </Button>
      </div>
    </>
  );
};

export default DesktopMode;
