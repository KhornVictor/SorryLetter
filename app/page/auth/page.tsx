"use client";

import Appology from "@/components/ui/appology";
import BackButton from "@/components/ui/backButton";
import ErrorAlert from "@/components/ui/error_alert";
import IntroductionPanel from "@/components/ui/introductionPanel";
import LoginPanel from "@/components/ui/loginPanel";
import VideoPanel from "@/components/ui/videoPanel";
import Image from "next/image";
import type { MouseEvent } from "react";
import { useEffect, useRef, useState } from "react";

type SpawnedHeart = {
  id: number;
  x: number;
  y: number;
  size: number;
};

const HEART_ANIMATION_MS = 6000;
const MIN_HEART_SIZE = 20;
const MAX_HEART_SIZE = 100;
const HEART_SPAWN_INTERVAL_MS = 24;

export default function AuthPage() {
  const [isRegistering, setIsRegistering] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [hearts, setHearts] = useState<SpawnedHeart[]>([]);
  const shellRef = useRef<HTMLElement>(null);
  const nextIdRef = useRef(0);
  const lastSpawnAtRef = useRef(0);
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

  const handleParallax = (event: MouseEvent<HTMLElement>) => {
    const now = performance.now();
    if (now - lastSpawnAtRef.current >= HEART_SPAWN_INTERVAL_MS) {
      spawnHeart(event.clientX, event.clientY);
      lastSpawnAtRef.current = now;
    }

    if (!shellRef.current || window.innerWidth < 1024) return;
    const rect = shellRef.current.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 10;
    shellRef.current.style.setProperty("--parallax-x", `${x}px`);
    shellRef.current.style.setProperty("--parallax-y", `${y}px`);
  };

  const resetParallax = () => {
    if (!shellRef.current) return;
    lastSpawnAtRef.current = 0;
    shellRef.current.style.setProperty("--parallax-x", "0px");
    shellRef.current.style.setProperty("--parallax-y", "0px");
  };

  return (
    <main className="norothy-page h-screen bg-[#eef0ff] w-full relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-70 heart-animation-bg" />

      <div className="pointer-events-none absolute inset-0 z-70">
        {hearts.map((heart) => (
          <Image
            key={heart.id}
            src="/love.png"
            alt="Floating heart"
            width={heart.size}
            height={heart.size}
            className="heart-cursor-heart"
            style={{
              left: heart.x,
              top: heart.y,
              width: heart.size,
              height: heart.size,
            }}
          />
        ))}
      </div>

      <section
        ref={shellRef}
        onMouseMove={handleParallax}
        onMouseLeave={resetParallax}
        className="norothy-shell norothy-shell-enter relative z-30 mx-auto flex w-full h-screen overflow-hidden border border-white/60 bg-white/30 backdrop-blur-sm"
      >
        <div className="norothy-left relative hidden flex-col justify-between overflow-hidden bg-linear-to-br from-[#5665fc] via-[#7a86ff] to-[#7a86ff] text-white lg:flex">
          {isRegistering ? <VideoPanel /> : <IntroductionPanel />}
        </div>

        <div className="flex flex-1 items-center justify-center bg-[#fbfbff] p-6 md:p-10">
          {isRegistering ?<Appology />  : <LoginPanel
            isRegistering={isRegistering}
            setIsRegistering={setIsRegistering}
            errorMessage={errorMessage}
            setErrorMessage={setErrorMessage}
          />}
        </div>
      </section>
      <BackButton to="/" />

      {errorMessage && ErrorAlert({ errorMessage, setErrorMessage })}
    </main>
  );
}
