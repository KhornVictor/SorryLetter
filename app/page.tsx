"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { type MouseEvent, useEffect, useRef, useState } from "react";

type SpawnedHeart = {
  id: number;
  x: number;
  y: number;
  size: number;
};

const HEART_ANIMATION_MS = 6000;
const MIN_HEART_SIZE = 20;
const MAX_HEART_SIZE = 100;

export default function Home() {
  const router = useRouter();

  const goToAuth = () => {
    router.push("/page/auth");
  };

  const [hearts, setHearts] = useState<SpawnedHeart[]>([]);
  const nextIdRef = useRef(0);
  const timeoutsRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    return () => {
      for (const timeoutId of timeoutsRef.current) {
        window.clearTimeout(timeoutId);
      }
      timeoutsRef.current.clear();
    };
  }, []);

  const spawnHeart = (x: number, y: number) => {
    const id = nextIdRef.current++;
    const size =
      Math.floor(Math.random() * (MAX_HEART_SIZE - MIN_HEART_SIZE + 1)) +
      MIN_HEART_SIZE;

    setHearts((prev) => [...prev, { id, x, y, size }]);

    const timeoutId = window.setTimeout(() => {
      setHearts((prev) => prev.filter((heart) => heart.id !== id));
      timeoutsRef.current.delete(timeoutId);
    }, HEART_ANIMATION_MS);

    timeoutsRef.current.add(timeoutId);
  };

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    spawnHeart(event.clientX, event.clientY);
  };

  return (
    <main className="heart-animation-page relative h-screen w-full overflow-hidden bg-[#080b1a] text-white">

      <video
        src="/IMG_6126.mp4"
        className="h-full w-full object-cover"
        autoPlay
        muted
        playsInline
        onEnded={goToAuth}
      />

      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#0d1130]/20 via-[#070b20]/30 to-[#040613]/75" />

      <section className="absolute inset-0 flex flex-col items-center justify-end px-6 pb-12 text-center md:pb-16">
        <p className="text-sm uppercase tracking-[0.28em] text-white/75">
          Dear,
        </p>
        <h1 className="mt-3 font-serif text-4xl text-white md:text-6xl">
          RITH SOPHANITH
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-white/80 md:text-base">
          This website is a appology for all the times I have been a jerk to you.
        </p>

        <button
          type="button"
          onClick={goToAuth}
          className="mt-7 rounded-full border border-white/30 bg-white/15 px-6 py-2 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/25"
        >
          Skip Intro
        </button>
      </section>
    </main>
  );
}
