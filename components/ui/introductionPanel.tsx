import React, { useState } from "react";

export default function IntroductionPanel() {
  const [greeting, setGreeting] = useState("");

  React.useEffect(() => {
    const hours = new Date().getHours();
    if (hours < 12) {
      setGreeting("Good morning,");
    } else if (hours < 18) {
      setGreeting("Good afternoon,");
    } else {
      setGreeting("Good evening,");
    }
  }, []);
  return (
    <div className="norothy-introduction-panel p-10 h-full ">
      <div className="norothy-glow pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="absolute h-64 w-64 rounded-full bg-linear-to-r from-purple-500 to-pink-500 opacity-20 blur-3xl" />
      </div>

      <div className="norothy-parallax-layer relative z-10">
        <p className="norothy-fade-up norothy-delay-1 text-3xl font-serif tracking-tight text-gray-950/90">
          {greeting || "Hello,"}
        </p>
        <h1 className="norothy-fade-up norothy-delay-2 mt-12 max-w-md text-6xl font-serif leading-tight text-gray-950/95">
          Rith Sophanith
        </h1>
        <p className="norothy-fade-up norothy-delay-3 mt-6 max-w-md text-base leading-7 text-gray-950/80">
         Sorry for being a jerk to you. I hope this website can make up for all the times I have hurt you. Register to read more about my apology.
        </p>
      </div>

      <div className="norothy-scene norothy-parallax-layer relative z-10 mt-10 w-full">
        <img
          src="https://media.giphy.com/media/QpXG2TEd8wUA8/giphy.gif"
          className="w-full h-120 object-contain"
          alt=""
        />
      </div>
    </div>
  );
}
