import { Controls } from '@/components/Controls';
import { Board } from '@/components/Board';

export default function Home() {
  return (
    <div className="p-4">
      <Controls />
      <Board />
    </div>
  );
}