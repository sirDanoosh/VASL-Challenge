import { FaceButton } from "./FaceButton";

export const Header = () => (
  <header className="flex items-center justify-between p-4 bg-white shadow-md">
    <h1 className="text-2xl font-bold">Minesweeper</h1>
    <FaceButton />
  </header>
);
