import type { ReactNode } from "react";
import { cn } from "../lib/utils/cn";
import type React from "react";

type Ibutton = {
  children: ReactNode;
  className: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button = ({ children, className, ...rest }: Ibutton) => {
  return (
    <>
      <button
        className={cn(
          "font-[Bogle] capitalize m-auto p-3 text-white text-[30px] cursor-pointer",
          className
        )}
        {...rest}
      >
        {children}
      </button>
    </>
  );
};

export default Button;
