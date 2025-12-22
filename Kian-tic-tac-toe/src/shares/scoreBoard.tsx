import type { ReactNode } from "react";
import { cn } from "../lib/utils/cn";

type Iscore = {
  children: ReactNode;
  mode: "left" | "right" | "none";
  className: string;
};

const styles = {
  left: " flex font-[Bogle] flex-col justify-center items-center text-center  bg-[#ff6600]  text-[30px] p-10 rounded-b-[40px] shadow-2xl rounded-r-[40px]",
  right:
    " flex flex-col font-[Bogle] justify-center items-center text-center  bg-[#ff6600]  text-[30px] p-10 rounded-b-[40px] shadow-2xl rounded-l-[40px]",
  none: "",
};

const ScoreBoard = ({ children, mode = "none", className }: Iscore) => {
  return (
    <>
      <p className={cn(styles[mode], className)}>{children}</p>
    </>
  );
};
export default ScoreBoard;
