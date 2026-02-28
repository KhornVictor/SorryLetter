"use client";

import { useRouter } from "next/navigation";

export default function BackButton({ to }: { to: string }) {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push(to)}
      className="bg-[#7a86ff] text-white px-4 py-2 rounded-xl shadow-md hover:bg-[#6a76ef] duration-300 hover:scale-105 transition absolute top-4 right-4 z-50 cursor-pointer"
    >
      ← Back
    </button>
  );
}
