import type React from "react";
import { useEffect } from "react";
import XIcon from "../../../../icons/XIcon";
import OIcon from "../../../../icons/OIcon";
import Cells from "../../../../shares/buttonCells";
import type { Iobject } from "../../../../types/playersTypes";

interface Igame {
  currentPlayer: "X" | "O";
  setCurrentPlayer: React.Dispatch<React.SetStateAction<"X" | "O">>;
  playersMovement: Iobject;
  setPlayersMovement: React.Dispatch<React.SetStateAction<Iobject>>;
  draw: number[];
  setDraw: React.Dispatch<React.SetStateAction<number[]>>;
  setWinner: React.Dispatch<React.SetStateAction<{ X: number; O: number }>>;
  winner: { X: number; O: number };
}
const GameTable = ({
  currentPlayer,
  setCurrentPlayer,
  playersMovement,
  setPlayersMovement,
  draw,
  setDraw,
  setWinner,
  winner,
}: Igame) => {
  const rows = [
    {
      col_id: 1,
    },
    {
      col_id: 2,
    },
    {
      col_id: 3,
    },
    {
      col_id: 4,
    },
    {
      col_id: 5,
    },
    {
      col_id: 6,
    },
    {
      col_id: 7,
    },
    {
      col_id: 8,
    },
    {
      col_id: 9,
    },
  ];

  const winningConditions = [
    ["1", "2", "3"],
    ["4", "5", "6"],
    ["7", "8", "9"],
    ["1", "5", "9"],
    ["3", "5", "7"],
    ["1", "4", "7"],
    ["2", "5", "8"],
    ["3", "6", "9"],
  ];

  function switchPlayers(id: number) {
    let mixedArr = [...playersMovement.X, ...playersMovement.O];
    if (mixedArr.includes(id.toString())) return;
    const newBoard = {
      ...playersMovement,
      [currentPlayer]: [...playersMovement[currentPlayer], id.toString()],
    };
    setPlayersMovement(newBoard);
    if (newBoard[currentPlayer].length > 3) newBoard[currentPlayer].shift();
    const newCurrent = currentPlayer === "X" ? "O" : "X";
    setCurrentPlayer(newCurrent);
    setDraw((prev) => [...prev, id]);
    if (newBoard[currentPlayer].length > 2) {
      winChecker(newBoard, newCurrent);
    }
    if (winner[currentPlayer] >= 3) {
      setPlayersMovement((prev) => ({
        ...prev,
        O: [],
        X: [],
      }));
      setWinner({ X: 0, O: 0 });
      setCurrentPlayer("X");
    }
  }
  // console.log(playersMovement);

  function winChecker(newMove: Iobject, newCurrentPlayer: string) {
    for (const winCase of winningConditions) {
      const everyItem = winCase.every(
        (item) => newMove[currentPlayer].includes(item) === true
      );
      // console.log(everyItem);
      if (newCurrentPlayer === "O" && everyItem === true) {
        setWinner((prev) => ({
          ...prev,
          X: prev.X++,
        }));
        setPlayersMovement((prev) => ({
          ...prev,
          O: [],
          X: [],
        }));
        setDraw([]);
        setCurrentPlayer("X");
      } else if (newCurrentPlayer === "X" && everyItem === true) {
        setWinner((prev) => ({
          ...prev,
          O: prev.O++,
        }));
        setPlayersMovement((prev) => ({
          ...prev,
          O: [],
          X: [],
        }));
        setDraw([]);
        setCurrentPlayer("O");
      }
    }
  }
  // console.log(winner);

  useEffect(() => {
    if (draw.length > 20) {
      setPlayersMovement((prev) => ({
        ...prev,
        O: [],
        X: [],
      }));
      setDraw([]);
    }
  }, [draw]);

  return (
    <>
      <div className=" md:w-[480px] h-auto xs:p-2 flex justify-center rounded-[20px] xs:w-full items-center bg-amber-100">
        <div className="grid w-full p-5  grid-cols-3 xs:gap-7 md:gap-5 h-full">
          {rows &&
            rows.map((item, index) => (
              <Cells
                key={item.col_id}
                id={item.col_id.toString()}
                onClick={() => switchPlayers(index + 1)}
              >
                {playersMovement.X.includes(item.col_id.toString()) ? (
                  <XIcon />
                ) : playersMovement.O.includes(item.col_id.toString()) ? (
                  <OIcon />
                ) : (
                  ""
                )}
              </Cells>
            ))}
        </div>
      </div>
    </>
  );
};

export default GameTable;
