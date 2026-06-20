"use client";

import { useRef} from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const VIBRANT_COLORS = [
  "#FF006E", "#FB5607", "#FFBE0B", "#8338EC",
  "#3A86FF", "#06FFB4", "#FF4D6D", "#F72585", "#4CC9F0", "#08d434"
];

const TITLE_ROWS = ["fes", "ti", "val", "le"];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mainTitle = "festivalle";
  const splitTitle = mainTitle.split("");

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 801px)", () => {
      const tl = gsap.timeline();
      tl.from(".falling-letter", {
        y: -300,
        rotation: () => gsap.utils.random(-25, 25),
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: "bounce.out",
      });
      tl.to(".falling-letter", {
        marginRight: "-10px",
        marginLeft: "-10px",
        rotation: 0,
        duration: 0.3,
        ease: "power2.out",
      });
      tl.to(".fire-wave", { left: "120%", duration: 1.5, ease: "power2.inOut" }, "-=0.1");
      tl.to(".curtain", { width: "100%", duration: 1.5, ease: "power2.inOut" }, "<");
      tl.from(".colored-title", { opacity: 0, duration: 0.5, ease: "power2.out" });
      tl.from(".scroll-indicator", { opacity: 0, y: -20, duration: 0.5 });
    });

    mm.add("(max-width: 800px)", () => {
      const tl = gsap.timeline();
      tl.from(".arc-letter", {
        opacity: 0,
        y: -60,
        rotation: () => gsap.utils.random(-20, 20),
        duration: 1,
        stagger: 0.15,
        ease: "bounce.out",
      });
      tl.from(".scroll-indicator", { opacity: 0, y: -20, duration: 0.5 });
    });

    gsap.to(".scroll-arrow", {
      y: 10,
      duration: 0.8,
      yoyo: true,
      repeat: -1,
      ease: "power1.inOut",
    });
  }, { scope: containerRef });

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen bg-black flex flex-col justify-center items-center overflow-hidden pt-20"
    >
      <div className="hidden min-[801px]:flex relative items-center justify-center select-none h-20 sm:h-32.5 md:h-42.5 lg:h-55 xl:h-65 w-full px-2">
        <h1 className="dark-title absolute flex font-modak text-[85px] md:text-[120px] lg:text-[155px] xl:text-[190px] uppercase text-neutral-800 tracking-wider z-0">
          {splitTitle.map((ch, i) => (
            <span key={i} className="falling-letter inline-block px-1 md:px-2 lg:px-3 xl:px-4">
              {ch}
            </span>
          ))}
        </h1>
        <div className="curtain absolute top-0 left-0 h-full bg-black z-10" style={{ width: 0 }} />
        <h1 className="colored-title absolute flex font-modak text-[85px] md:text-[120px] lg:text-[155px] xl:text-[190px] uppercase text-transparent bg-linear-to-r from-amber-400 via-orange-500 to-fuchsia-600 bg-clip-text tracking-[8px] md:tracking-[12px] lg:tracking-[16px] xl:tracking-[19px] z-20">
          {mainTitle}
        </h1>
        <div className="fire-wave absolute top-0 left-[-20%] w-12 h-full bg-linear-to-b from-transparent via-amber-400 to-transparent blur-md shadow-[0_0_30px_#f59e0b,0_0_60px_#ef4444] pointer-events-none z-30" />
      </div>

      <div className="flex min-[801px]:hidden flex-col items-center justify-center select-none w-full" style={{ height: "calc(100vh - 160px)" }}>
        {TITLE_ROWS.map((row, i) => (
          <span
            key={i}
            className="arc-letter font-modak uppercase leading-[0.88] text-center"
            style={{
              fontSize: "clamp(56px, 18vw, 110px)",
              color: VIBRANT_COLORS[i * 2] ?? VIBRANT_COLORS[i],
              textShadow: `0 0 24px ${VIBRANT_COLORS[i * 2] ?? VIBRANT_COLORS[i]}99`,
            }}
          >
            {row}
          </span>
        ))}
      </div>

      <div className="scroll-indicator absolute bottom-4 sm:bottom-8 flex flex-col items-center gap-2 text-neutral-400 font-sans text-xs tracking-widest uppercase pointer-events-none">
        <span className="max-[801px]:hidden">Aşağı Kaydır</span>
        <svg className="scroll-arrow w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  );
}