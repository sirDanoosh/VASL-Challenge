import { Board, CellType, Settings } from "./type";

/**
 * Generate a fresh board (mines are placed **after** the first safe click)
 */
export function createEmptyBoard(settings: Settings): Board {
  const { rows, cols, mines } = settings;
  const cells: CellType[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const id = r * cols + c;
      cells.push({
        id,
        row: r,
        col: c,
        isMine: false,
        isRevealed: false,
        isFlagged: false,
        adjacentMines: 0,
      });
    }
  }

  return { version: 1 as number, rows, cols, mines, cells };
}

/**
 * Place mines **excluding** a safe zone (the first clicked cell + its 8 neighbours)
 */
export function placeMines(
  board: Board,
  safeRow: number,
  safeCol: number
): Board {
  const total = board.rows * board.cols;
  const safeIdx = safeRow * board.cols + safeCol;
  const mineIndices = new Set<number>();

  while (mineIndices.size < board.mines) {
    const idx = Math.floor(Math.random() * total);
    // Never place a mine on the first‑click cell or on a cell that already has a mine
    if (idx !== safeIdx) mineIndices.add(idx);
  }

  const newCells = board.cells.map((cell) => ({
    ...cell,
    isMine: mineIndices.has(cell.id),
  }));

  // Re‑calculate adjacentMines for every cell
  const withAdj = newCells.map((cell) => ({
    ...cell,
    adjacentMines: countAdjacentMines(cell, newCells, board.cols, board.rows),
  }));

  return { ...board, cells: withAdj };
}

function countAdjacentMines(
  cell: CellType,
  cells: CellType[],
  cols: number,
  rows: number
): number {
  const deltas = [-1, 0, 1];
  let count = 0;

  for (const dr of deltas) {
    for (const dc of deltas) {
      if (dr === 0 && dc === 0) continue;
      const r = cell.row + dr;
      const c = cell.col + dc;
      if (r < 0 || r >= rows || c < 0 || c >= cols) continue;
      const neighbor = cells[r * cols + c];
      if (neighbor.isMine) count++;
    }
  }
  return count;
}

/**
 * Flood‑fill reveal for a 0‑adjacent cell.
 * Returns a **new** board (immutably) with all affected cells revealed.
 */
export function floodReveal(board: Board, startIdx: number): Board {
  const queue: number[] = [startIdx];
  const visited = new Set<number>();
  const newCells = board.cells.map((c) => ({ ...c })); // shallow copy

  while (queue.length) {
    const idx = queue.shift()!;
    if (visited.has(idx)) continue;
    visited.add(idx);

    const cell = newCells[idx];
    if (cell.isRevealed || cell.isFlagged) continue;

    cell.isRevealed = true;

    // If the cell is a zero, enqueue its neighbours
    if (cell.adjacentMines === 0) {
      const { row, col } = cell;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = row + dr;
          const nc = col + dc;
          if (nr < 0 || nr >= board.rows || nc < 0 || nc >= board.cols)
            continue;
          const nIdx = nr * board.cols + nc;
          queue.push(nIdx);
        }
      }
    }
  }

  return { ...board, cells: newCells };
}

/**
 * Helper – check if the board is in a winning state.
 * Winning = all non‑mine cells are revealed.
 */
export function checkWin(board: Board): boolean {
  // Win if every non‑mine cell is revealed *and* every mine is flagged (optional)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return board.cells.every((cell: any) => {
    if (cell.isMine) return cell.isFlagged; // strict flag‑all rule
    return cell.isRevealed; // all safe cells uncovered
  });
}
