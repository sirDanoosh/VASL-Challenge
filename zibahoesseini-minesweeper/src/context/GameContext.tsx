/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { createContext, useContext, useEffect, useReducer } from "react";
import {
  createEmptyBoard,
  placeMines,
  floodReveal,
  checkWin,
} from "@/lib/board";
import { Difficulty, GameState, Settings } from "@/lib/type";

/* ---------- Action بدون custom ---------- */
type Action =
  | { type: "NEW_GAME"; payload: { difficulty: Difficulty; custom?: Settings } }
  | { type: "FIRST_CLICK"; payload: { row: number; col: number } }
  | { type: "REVEAL_CELL"; payload: { row: number; col: number } }
  | { type: "TOGGLE_FLAG"; payload: { row: number; col: number } }
  | { type: "TICK" }
  | { type: "RESET" };

const defaultSettings: Record<Difficulty, Settings> = {
  beginner: { rows: 9, cols: 9, mines: 10 },
  intermediate: { rows: 16, cols: 16, mines: 40 },
  expert: { rows: 16, cols: 30, mines: 99 },
  custom: { rows: 0, cols: 0, mines: 0 },
};

/* ---------- Context ---------- */
const GameContext = createContext<{
  state: GameState;
  dispatch: React.Dispatch<Action>;
}>({
  state: {
    board: null,
    status: "idle",
    elapsed: 0,
    flagsPlaced: 0,
    moves: 0,
    settings: defaultSettings.beginner,
  },
  dispatch: () => null,
});

/* ---------- Reducer ---------- */
function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    /* --------------------------------------------------------------- */
    case "NEW_GAME": {
      const settings = action.payload.custom
        ? action.payload.custom
        : defaultSettings[action.payload.difficulty];
      const board = createEmptyBoard(settings);
      return {
        ...state,
        board,
        settings,
        status: "idle",
        elapsed: 0,
        flagsPlaced: 0,
        moves: 0,
      };
    }

    /* --------------------------------------------------------------- */
    case "FIRST_CLICK": {
      if (!state.board) return state;
      const { row, col } = action.payload;
      const boardWithMines = placeMines(state.board, row, col);
      const idx = row * boardWithMines.cols + col;
      const newBoard = floodReveal(boardWithMines, idx);
      const newStatus = checkWin(newBoard) ? "won" : "playing";
      return {
        ...state,
        board: newBoard,
        status: newStatus,
        moves: state.moves + 1,
      };
    }

    /* --------------------------------------------------------------- */
    case "REVEAL_CELL": {
      if (!state.board) return state;
      const { row, col } = action.payload;
      const idx = row * state.board.cols + col;
      const cell = state.board.cells[idx];

      // اولین کلیک → تبدیل به FIRST_CLICK
      if (state.status === "idle") {
        return reducer(state, { type: "FIRST_CLICK", payload: { row, col } });
      }

      // سلول قبلاً باز یا پرچم‌دار → کاری نمی‌کنیم
      if (cell.isRevealed || cell.isFlagged) return state;

      // کلیک روی مین → باخت
      if (cell.isMine) {
        const revealed = state.board.cells.map((c) => ({
          ...c,
          isRevealed: c.isMine ? true : c.isRevealed,
        }));
        return {
          ...state,
          board: { ...state.board, cells: revealed as any },
          status: "lost",
          moves: state.moves + 1,
        };
      }

      // باز کردن عادی (شامل flood‑fill)
      const newBoard = floodReveal(state.board, idx);
      const newStatus = checkWin(newBoard) ? "won" : state.status;
      return {
        ...state,
        board: newBoard,
        status: newStatus,
        moves: state.moves + 1,
      };
    }

    /* --------------------------------------------------------------- */
    case "TOGGLE_FLAG": {
      if (!state.board) return state;
      const { row, col } = action.payload;
      const idx = row * state.board.cols + col;
      const cell = state.board.cells[idx];
      if (cell.isRevealed) return state; // نمی‌شود پرچم روی سلول باز بگذاریم

      const newCell = { ...cell, isFlagged: !cell.isFlagged };
      const newCells = [...state.board.cells];
      newCells[idx] = newCell;

      const newFlags = newCell.isFlagged
        ? state.flagsPlaced + 1
        : state.flagsPlaced - 1;

      const maybeWin = checkWin({ ...state.board, cells: newCells });

      return {
        ...state,
        board: { ...state.board, cells: newCells },
        flagsPlaced: newFlags,
        status: maybeWin ? "won" : state.status,
      };
    }

    /* --------------------------------------------------------------- */
    case "TICK": {
      if (state.status !== "playing") return state;
      return { ...state, elapsed: state.elapsed + 1 };
    }

    /* --------------------------------------------------------------- */
    case "RESET": {
      // ریست با استفاده از تنظیمات فعلی (state.settings) انجام می‌شود
      // این همان کاری است که NEW_GAME انجام می‌دهد، فقط از تنظیمات جاری استفاده می‌کنیم.
      const settings = state.settings;
      const board = createEmptyBoard(settings);
      return {
        ...state,
        board,
        status: "idle",
        elapsed: 0,
        flagsPlaced: 0,
        moves: 0,
        // settings همان‌مانند قبلاً می‌ماند (یا می‌توانید به پیش‌فرض بازگردید)
        settings,
      };
    }

    default:
      return state;
  }
}

/* ---------- Provider ---------- */
export const GameProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(reducer, {
    board: null,
    status: "idle",
    elapsed: 0,
    flagsPlaced: 0,
    moves: 0,
    settings: defaultSettings.beginner,
  });

  /* ---- TIMER ---- */
  useEffect(() => {
    if (state.status !== "playing") return;
    const id = setInterval(() => dispatch({ type: "TICK" }), 1000);
    return () => clearInterval(id);
  }, [state.status]);

  /* ---- PERSISTENCE (optional) ---- */
  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = localStorage.getItem("minesweeper_state");
    if (saved) {
      const parsed = JSON.parse(saved) as GameState;
      // اگر board معتبر بود، حالت ذخیره‌شده را برمی‌گردانیم
      if (parsed.board?.version) {
        // در اینجا می‌توانیم مستقیم state را جایگزین کنیم
        // اما برای سادگی فقط یک ریست ساده انجام می‌دهیم
        dispatch({ type: "RESET" });
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem("minesweeper_state", JSON.stringify(state));
  }, [state]);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
};

/* ---------- Hook ---------- */
export const useGame = () => useContext(GameContext);
