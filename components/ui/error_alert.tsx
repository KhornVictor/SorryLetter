import React from "react";

export default function ErrorAlert({ errorMessage, setErrorMessage }: { errorMessage: string; setErrorMessage: (message: string) => void }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 w-[min(360px,calc(100vw-2rem))] rounded-2xl border  bg-red-500 px-4 py-3 shadow-xl animate-in slide-in-from-bottom-3 duration-300">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 h-2.5 w-2.5 shrink-0 rounded-full bg-white" />
        <div className="flex-1">
          <p className="text-sm font-semibold text-red-50">Submission Error</p>
          <p className="mt-1 text-sm text-red-50">{errorMessage}</p>
        </div>
        <button
          type="button"
          onClick={() => setErrorMessage("")}
          className="rounded-md px-2 py-1 text-xs font-medium text-red-50 transition hover:bg-red-700"
        >
          Close
        </button>
      </div>
    </div>
  );
}
