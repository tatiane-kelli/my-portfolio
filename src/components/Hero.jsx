import { useEffect } from 'react';
import  { playHeroIntro } from "../animations/heroAnimations";
import { playBatTransition } from "../animations/batAnimation";

export default function Hero() {
  useEffect(() => {
    playHeroIntro();
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center text-white px-24 bg-gradient-to-br from-zinc-900 via-[#12080b] to-black"
    >
      <div className="ml-20 max-w-xl text-neutral-200">
        
        <p className="text-sm mb-4 opacity-80">
          Hi, my name is
        </p>

        <h1
          className="text-6xl font-semibold mb-4 relative"
          id="hero-name"
        >
          Tatiane
          <span
            id="name-glow"
            className="absolute left-0 top-1/2 h-[2px] w-full bg-red-700 opacity-0"
          />
        </h1>

        <p className="mb-10 opacity-80">
          I’m a web developer.
        </p>

        <p className="text-lg italic mb-8">
          I build immersive, animated web experiences.
        </p>

        <button
          id="view-projects"
          className="text-red-600 italic hover:translate-x-1 transition"
          onClick={() => playBatTransition(() => {console.log("go to projects");})}
        >
          → View Projects
        </button>

      </div>
    </section>
  );
}