"use client";

import { useState } from "react";
import { useGame } from "@/context/GameContext";
import { Settings } from "@/lib/type";

interface Props {
  open: boolean;
  onClose: () => void;
}

/* --------------------------------------------------------------- */
export const CustomSettings = ({ open, onClose }: Props) => {
  const { dispatch } = useGame();

  // مقادیر پیش‌فرض ساده – می‌توانید به دلخواه مقدار اولیه بدهید
  const [rows, setRows] = useState<number>(8);
  const [cols, setCols] = useState<number>(8);
  const [mines, setMines] = useState<number>(10);
  const [error, setError] = useState<string | null>(null);

  const validate = (s: Settings) => {
    if (s.rows <= 0 || s.cols <= 0) return "Rows and cols must be > 0";
    if (s.mines < 0) return "Mines must be >= 0";
    if (s.mines >= s.rows * s.cols)
      return "Mines must be less than total cells";
    return null;
  };

  const handleSubmit = () => {
    const newSettings: Settings = { rows, cols, mines };
    const err = validate(newSettings);
    if (err) {
      setError(err);
      return;
    }
    // ارسال اکشن NEW_GAME با difficulty: "custom" و تنظیمات سفارشی
    dispatch({
      type: "NEW_GAME",
      payload: { difficulty: "custom", custom: newSettings },
    });
    // بستن مودال
    onClose();
  };

  if (!open) return null; // نمایش فقط وقتی open باشد

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
      <div className="bg-white rounded-lg p-6 w-80 shadow-lg">
        <h2 className="text-lg font-semibold mb-4">Custom board</h2>

        <div className="grid gap-3">
          <label className="flex flex-col">
            Rows
            <input
              type="number"
              min={1}
              value={rows}
              onChange={(e) => setRows(Number(e.target.value))}
              className="border rounded px-2 py-1"
            />
          </label>

          <label className="flex flex-col">
            Columns
            <input
              type="number"
              min={1}
              value={cols}
              onChange={(e) => setCols(Number(e.target.value))}
              className="border rounded px-2 py-1"
            />
          </label>

          <label className="flex flex-col">
            Mines
            <input
              type="number"
              min={0}
              value={mines}
              onChange={(e) => setMines(Number(e.target.value))}
              className="border rounded px-2 py-1"
            />
          </label>

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <div className="flex justify-end gap-2 mt-4">
            <button
              onClick={onClose}
              className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700"
            >
              Start
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
