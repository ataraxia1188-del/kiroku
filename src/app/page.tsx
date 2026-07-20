"use client";

import { useMemo, useState } from "react";

const AGAIN_OPTIONS = ["◎", "○", "△"] as const;
type AgainOption = (typeof AGAIN_OPTIONS)[number];

type Status = "idle" | "submitting" | "success" | "error";

export default function Home() {
  const [storeName, setStoreName] = useState("");
  const [area, setArea] = useState("");
  const [memo, setMemo] = useState("");
  const [again, setAgain] = useState<AgainOption | "">("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const today = useMemo(
    () =>
      new Intl.DateTimeFormat("ja-JP", {
        year: "numeric",
        month: "long",
        day: "numeric",
        weekday: "short",
      }).format(new Date()),
    []
  );

  const resetForm = () => {
    setStoreName("");
    setArea("");
    setMemo("");
    setAgain("");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (storeName.trim() === "") {
      setStatus("error");
      setErrorMessage("店名を入力してください");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ storeName, area, memo, again: again || undefined }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "送信に失敗しました");
      }

      setStatus("success");
      resetForm();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "送信に失敗しました");
    }
  };

  return (
    <div className="flex min-h-full flex-col items-center bg-zinc-50 px-4 py-8 dark:bg-black">
      <main className="flex w-full max-w-md flex-col gap-6">
        <header className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            🍻 飲み歩きメモ
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">{today}</p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 rounded-2xl bg-white p-5 shadow-sm dark:bg-zinc-900"
        >
          <div className="flex flex-col gap-2">
            <label
              htmlFor="storeName"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              店名 <span className="text-red-500">*</span>
            </label>
            <input
              id="storeName"
              type="text"
              required
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
              placeholder="例）居酒屋 花まる"
              className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-base text-zinc-900 outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="area"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              エリア
            </label>
            <input
              id="area"
              type="text"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="例）渋谷"
              className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-base text-zinc-900 outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="memo"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              メモ
            </label>
            <textarea
              id="memo"
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder="料理、雰囲気、値段など"
              rows={4}
              className="w-full resize-none rounded-xl border border-zinc-300 bg-white px-4 py-3 text-base text-zinc-900 outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50"
            />
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              また行く
            </span>
            <div className="grid grid-cols-3 gap-2">
              {AGAIN_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() =>
                    setAgain((current) => (current === option ? "" : option))
                  }
                  className={`rounded-xl border py-3 text-xl font-semibold transition-colors ${
                    again === option
                      ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-50 dark:bg-zinc-50 dark:text-zinc-900"
                      : "border-zinc-300 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {status === "error" && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-950 dark:text-red-400">
              {errorMessage}
            </p>
          )}
          {status === "success" && (
            <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-600 dark:bg-green-950 dark:text-green-400">
              Notionに保存しました！
            </p>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full rounded-xl bg-zinc-900 py-3 text-base font-semibold text-white transition-colors disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900"
          >
            {status === "submitting" ? "送信中..." : "記録する"}
          </button>
        </form>
      </main>
    </div>
  );
}
