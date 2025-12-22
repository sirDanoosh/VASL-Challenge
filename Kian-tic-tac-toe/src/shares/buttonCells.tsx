import type React from "react";
import type { ReactNode } from "react";

type Icells = {
  children: ReactNode;
} & React.HTMLAttributes<HTMLButtonElement>;

const Cells = ({ children, ...rest }: Icells) => {
  return (
    <div>
      <button
        className={`bg-[#964B00] cursor-pointer font-[Archivo] text-white uppercase rounded-[17px] md:p-16 xs:p-10 w-full h-5 flex items-center justify-center outline-0 focus:outline-red-700 focus:outline-3`}
        {...rest}
      >
        {children}
      </button>
    </div>
  );
};

export default Cells;
