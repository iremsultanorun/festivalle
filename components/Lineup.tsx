"use client"; 

import { useRef } from "react"; 
import gsap from "gsap"; 
import { useGSAP } from "@gsap/react"; 
import { ScrollTrigger } from "gsap/ScrollTrigger"; 
import Image from "next/image"; 

import Satori from "@/public/lineup-images/Satori.jpeg";
import Acid_Pauli from "@/public//lineup-images/Acid-Pauli.jpeg";
import Jan_Blomqvist from "@/public/lineup-images/Jan-Blomqvist.jpeg";
import Peggy_Gou from "@/public/lineup-images/Peggy-Gou.jpeg";
import Ben_Böhmer from "@/public/lineup-images/Ben-Böhmer.jpeg";


  gsap.registerPlugin(ScrollTrigger);


const LINEUP_DATA = [
  { id: 1, name: "Satori",        time: "22:00 - 00:00", stage: "Ana Sahne",        genre: "Live Melodic",        img: Satori },
  { id: 2, name: "Acid Pauli",    time: "00:00 - 02:00", stage: "Orman Sahnesi",    genre: "Downtempo Electronic", img: Acid_Pauli },
  { id: 3, name: "Jan Blomqvist", time: "02:00 - 04:00", stage: "Ana Sahne",        genre: "Live Techno",         img: Jan_Blomqvist },
  { id: 4, name: "Peggy Gou",     time: "04:00 - 06:00", stage: "Sahil Sahnesi",    genre: "House / Tech House",  img: Peggy_Gou },
  { id: 5, name: "Ben Böhmer",    time: "06:00 - 08:00", stage: "Gün Doğumu Sahnesi", genre: "Progressive Live", img: Ben_Böhmer },
];

const TOTAL = LINEUP_DATA.length; 
const ANGLE_STEP = 360 / TOTAL; 
const SCROLL_PER_ARTIST = 700; 

export default function Lineup() {
  const sectionRef  = useRef<HTMLDivElement>(null); 
  const wrapperRef  = useRef<HTMLDivElement>(null); 
  const wheelRef    = useRef<HTMLDivElement>(null); 
  const cardRef     = useRef<HTMLDivElement>(null); 

  const nameRefs = useRef<(HTMLDivElement | null)[]>([]);

  const nameTextRef  = useRef<HTMLHeadingElement>(null);
  const genreRef  = useRef<HTMLSpanElement>(null);
  const timeRef   = useRef<HTMLSpanElement>(null);
  const stageRef  = useRef<HTMLSpanElement>(null);

  function updateCard(index: number) {
    const artist = LINEUP_DATA[index];
    if (!artist) return;

    const targets = [nameTextRef.current, genreRef.current, timeRef.current, stageRef.current];
    const imgEl = document.getElementById("lineup-img") as HTMLImageElement | null;
    
    gsap.killTweensOf([...targets, imgEl]);
    
    gsap.to([...targets, imgEl], {
      opacity  : 0,
      y        : -10, 
      duration : 0.2, 
      ease     : "power2.in",
      onComplete: () => {
        if (nameTextRef.current) nameTextRef.current.textContent = artist.name;
        if (genreRef.current)    genreRef.current.textContent   = artist.genre;
        if (timeRef.current)     timeRef.current.textContent    = artist.time;
        if (stageRef.current)    stageRef.current.textContent   = artist.stage;
        if (imgEl)               imgEl.src                      = (artist.img as { src: string }).src;

        gsap.fromTo([...targets, imgEl], 
          { opacity: 0, y: 10 }, 
          { 
            opacity: 1, 
            y: 0, 
            duration: 0.35, 
            ease: "power2.out", 
            stagger: 0.02 
          }
        );
      },
    });
  }

  function updateLabels(rawIndex: number) {
    nameRefs.current.forEach((el, i) => {
      if (!el) return;
      
      const dist = Math.abs(i - rawIndex);
      const opacity = dist < 0.5 ? 1 : Math.max(0.15, 1 - dist * 0.6);
      const isActive = dist < 0.4;

      gsap.set(el, {
        opacity,
        color: isActive ? "#ebe42d" : "#e5e5e5", 
        textShadow: isActive ? "2px 2px 0px rgba(163,230,53,0.2)" : "none", 
      });
    });
  }
  
  useGSAP(() => {
    const section  = sectionRef.current!;
    const wheel    = wheelRef.current!;
    
    let lastIndex = 0; 

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger : section, 
        start   : "top top", 
        end     : `+=${SCROLL_PER_ARTIST * (TOTAL - 1)}`, 
        pin     : true, 
        scrub   : 1.2, 
        anticipatePin: 1, 
        
        onUpdate: (self) => {
          const rawIndex = self.progress * (TOTAL - 1);
          const index    = Math.round(rawIndex);

          if (index !== lastIndex) {
            lastIndex = index; 
            updateCard(index); 
          }
          
          updateLabels(rawIndex);
        },
      },
    });

    tl.to(wheel, {
      rotateX  : -ANGLE_STEP * (TOTAL - 1), 
      ease     : "none", 
    });

    gsap.from(cardRef.current, {
      opacity  : 0,
      x        : 60, 
      duration : 0.9, 
      ease     : "power3.out", 
      scrollTrigger: {
        trigger : section,
        start   : "top 80%", 
        once    : true, 
      },
    });

    updateCard(0);
    updateLabels(0);

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, { scope: sectionRef }); 

  return (
    <div
      ref={sectionRef}
      id="lineup"
      className="relative w-full h-screen bg-linear-to-b from-black to-yellow-300 flex items-center justify-between px-16 overflow-hidden select-none"
    >
      <div
        ref={wrapperRef}
        className="relative w-1/2 h-125 flex items-center justify-center"
        style={{
          perspective: "1200px", 
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 25%, black 75%, transparent 100%)",
          maskImage: "linear-gradient(to bottom, transparent 0%, black 25%, black 75%, transparent 100%)",
        }}
      >
        <div
          ref={wheelRef}
          className="relative w-full h-20 flex items-center justify-center"
          style={{ transformStyle: "preserve-3d" }} 
        >
          {LINEUP_DATA.map((artist, i) => {
            const itemRotation = i * ANGLE_STEP; 
            return (
              <div
                key={artist.id}
                ref={(el) => { nameRefs.current[i] = el; }} 
                className="absolute font-modak uppercase transition-transform duration-100"
                style={{
                  fontSize       : "4.5rem",
                  transformStyle : "preserve-3d",
                  transform      : `rotateX(${itemRotation}deg) translateZ(220px)`,
                  willChange     : "opacity, color, transform", 
                }}
              >
                {artist.name}
              </div>
            );
          })}
        </div>
      </div>

      <div
        ref={cardRef}
        className="artist-card w-1/3 h-137.5 bg-white rounded-3xl p-8 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-neutral-900 relative overflow-hidden"
      >
        <div className="absolute -top-20 -right-20 w-48 h-48 bg-fuchsia-500/20 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-cyan-500/10 blur-3xl rounded-full pointer-events-none" />

        <div className="w-full h-3/5 rounded-2xl overflow-hidden relative bg-neutral-100">
          <Image
            id="lineup-img" 
            src={(LINEUP_DATA[0].img as { src: string }).src} 
            alt="artist"
            className="w-full h-full object-cover scale-105 will-change-transform"
            width={300}
            height={300}
          />
          <span
            ref={genreRef}
            className="absolute bottom-4 left-4 bg-lime-400 text-black font-sans font-black text-xs uppercase px-3 py-1.5 rounded-full tracking-wider"
          >
            {LINEUP_DATA[0].genre}
          </span>
        </div>

        <div className="flex flex-col gap-3 mt-4">
          <h3
            ref={nameTextRef}
            className="font-sans font-black text-3xl text-neutral-900 uppercase tracking-wider"
          >
            {LINEUP_DATA[0].name}
          </h3>

          <div className="flex items-center justify-between border-t border-neutral-800 pt-4 mt-2">
            <div className="flex flex-col">
              <span className="font-sans text-[10px] text-neutral-500 uppercase tracking-widest">
                Sahne Zamanı
              </span>
              <span ref={timeRef} className="font-sans font-bold text-sm text-neutral-900 mt-0.5">
                {LINEUP_DATA[0].time}
              </span>
            </div>
            <div className="flex flex-col text-right">
              <span className="font-sans text-[10px] text-neutral-500 uppercase tracking-widest">
                Lokasyon
              </span>
              <span ref={stageRef} className="font-sans font-bold text-sm text-lime-500 mt-0.5">
                {LINEUP_DATA[0].stage}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}