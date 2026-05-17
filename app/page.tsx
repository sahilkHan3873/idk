"use client";

import Button from "@/components/button";
import { useEffect, useState } from "react";

const texts = [
  "VIDEO FOR DEVELOPERS",
  "TRANSFORM VIDEO WITH SIMPLE APIs.",
  "Get Started",
  "Read Docs",
];

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentText = texts[currentIndex];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % texts.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);
  return (
    <main className="border-l border-r h-screen w-7xl mx-auto border-[#E5E3DF] flex justify-center items-center">
      {/* Content */}
      {/* <section className="flex flex-col items-center justify-center text-center pt-32">
        <p className="text-sm tracking-wide uppercase text-neutral-500">
          Technical Preview
        </p>

        <div className="relative h-[120px] flex items-center justify-center perspective w-full">
          {texts.map((text, i) => (
            <h1
              key={i}
              className={`absolute text-6xl font-semibold tracking-tight transition-all duration-700 ease-in-out transform-gpu
                ${i === currentIndex ? "opacity-100 rotate-x-0 translate-y-0" : "opacity-0 rotate-x-90 translate-y-6"}`}
            >
              {text}
            </h1>
          ))}
        </div>

        <p className="mt-6 max-w-2xl text-neutral-600 leading-relaxed">
          Stream, moderate, search, analyze and transform video with simple APIs
          built for developers.
        </p>

        <div className="mt-10 flex items-center gap-4">
          <button className="px-8 py-3 bg-orange-500 rounded-full text-sm font-medium hover:bg-orange-400 transition">
            Get Started
          </button>

          <button className="px-8 py-3 border border-neutral-400 rounded-full text-sm font-medium hover:bg-neutral-100 transition">
            Read Docs
          </button>
        </div>
      </section> */}
      <Button />
    </main>
  );
}

export const Line = ({
  position,
}: {
  position: "top" | "left" | "right" | "bottom";
}) => {
  return (
    <div
      className={`
        absolute bg-neutral-300 opacity-50
        ${
          position === "top"
            ? "top-0 left-0 w-screen h-px"
            : position === "left"
              ? "top-0 left-0 w-px h-screen"
              : position === "right"
                ? "bottom-0 right-0 w-px h-screen"
                : "bottom-0 left-0 w-screen h-px"
        }
      `}
    />
  );
};
