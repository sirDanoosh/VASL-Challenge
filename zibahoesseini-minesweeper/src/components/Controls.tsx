"use client";
import { useGame } from "@/context/GameContext";
import { Difficulty } from "@/lib/type";
import clsx from "clsx";
import { useState } from "react";
import { CustomSettings } from "./CustomSetting";

const DIFF_LABELS: Record<Difficulty, string> = {
  beginner: "Beginner (9×9, 10 mines)",
  intermediate: "Intermediate (16×16, 40 mines)",
  expert: "Expert (30×16, 99 mines)",
  custom: "Custom",
};

/* نگاشت ردیف و ستون برای مقایسه (شامل custom) */
const ROW_MAP: Record<Difficulty, number> = {
  beginner: 9,
  intermediate: 16,
  expert: 16,
  custom: 0, // مقدار پیش‌فرض؛ وقتی کاربر custom را انتخاب می‌کند، مقدار جدید می‌آید
};

const COL_MAP: Record<Difficulty, number> = {
  beginner: 9,
  intermediate: 16,
  expert: 30,
  custom: 0,
};

export const Controls = () => {
  const { state, dispatch } = useGame();
  const [customOpen, setCustomOpen] = useState(false); // نمایش مودال

  const startNew = (diff: Difficulty) => {
    if (diff === "custom") {
      // فقط باز کردن مودال؛ بقیه‌ی کار در مودال انجام می‌شود
      setCustomOpen(true);
      return;
    }
    dispatch({ type: "NEW_GAME", payload: { difficulty: diff } });
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <section className="flex flex-col items-center gap-3 my-4">
      {/* ---------- دکمه‌های سطح ---------- */}
      <div className="flex gap-2">
        {(["beginner", "intermediate", "expert", "custom"] as Difficulty[]).map(
          (d) => (
            <button
              key={d}
              onClick={() => startNew(d)}
              className={clsx(
                "px-3 py-1 rounded border",
                state.settings?.rows === ROW_MAP[d] &&
                  state.settings?.cols === COL_MAP[d] &&
                  "bg-blue-100 border-blue-500"
              )}
            >
              {DIFF_LABELS[d]}
            </button>
          )
        )}
      </div>

      {/* ---------- اطلاعات بازی ---------- */}
      <div className="flex gap-6 text-lg font-mono">
        <div>⏱️ {formatTime(state.elapsed)}</div>
        <div>🚩 {state.board ? state.board.mines - state.flagsPlaced : 0}</div>
        <div>🎯 Moves: {state.moves}</div>
      </div>

      {/* ---------- پیام‌های پایان بازی ---------- */}
      {state.status === "won" && (
        <div className="text-green-600 font-bold text-xl">🎉 You won! 🎉</div>
      )}
      {state.status === "lost" && (
        <div className="text-red-600 font-bold text-xl">
          💥 Boom! You hit a mine.
        </div>
      )}

      {/* ---------- مودال سفارشی ---------- */}
      <CustomSettings open={customOpen} onClose={() => setCustomOpen(false)} />
    </section>
  );
};
