"use client"; 

import { useRef } from "react"; 
import gsap from "gsap"; 
import { useGSAP } from "@gsap/react"; 
import { ScrollTrigger } from "gsap/ScrollTrigger"; 
import Image from "next/image"; 
import main_stage from "@/public/discovery-images/main-stage.jpeg"; 
import gastronomy_area from "@/public/discovery-images/gastronomy-area.jpeg"; 
import neon_chill from "@/public/discovery-images/neon-chill.jpeg"; 
import camp from "@/public/discovery-images/camp.jpeg"; 

const EXPLORE_CARDS = [
  { 
    id: "01", 
    title: "Ana Sahne (Main Stage)", 
    desc: "Devasa ses sistemleri ve görsel şovlarla festivalin kalbinin attığı yer. Gece yarısı ritim burada yükselir.", 
    img: main_stage, 
    align: "lg:left-12 lg:top-20" 
  },
  { 
    id: "02", 
    title: "Gastronomi Alanı", 
    desc: "Jet hızında premium sokak lezzetleri, buz gibi yerel içecekler ve energy depolayacağın gurme noktaları.", 
    img: gastronomy_area, 
    align: "lg:right-16 lg:top-32" 
  },
  { 
    id: "03", 
    title: "Kabile Çadırı (Neon Chill)", 
    desc: "Mistik kokular, el yapımı atölyeler ve festival kabile ruhunu sonuna kadar hissedeceğin mistik alan.", 
    img: neon_chill, 
    align: "lg:left-24 lg:bottom-20" 
  },
  { 
    id: "04", 
    title: "Kamp & Gün Doğumu", 
    desc: "Doğayla baş başa, çadırların kurulduğu ve sabahın ilk ışıklarında ambient setlerin çalacağı vaha.", 
    img: camp, 
    align: "lg:right-24 lg:bottom-12" 
  },
];

export default function Discovery() { 
  const containerRef = useRef<HTMLDivElement | null>(null); 
  const textSectionRef = useRef<HTMLDivElement | null>(null); 
  const textTrackRef = useRef<HTMLDivElement | null>(null); 
  const tunnelSectionRef = useRef<HTMLDivElement | null>(null); 

  useGSAP(() => { 
    gsap.registerPlugin(ScrollTrigger); 

    const section = containerRef.current!;
    const mm = gsap.matchMedia();

    const masterTl = gsap.timeline({
      scrollTrigger: { 
        trigger: section, 
        start: "top top", 
        end: "+=5500", 
        pin: true, 
        scrub: 2, 
      }
    });

    masterTl.to(textTrackRef.current, { 
      x: () => -(textTrackRef.current!.scrollWidth - window.innerWidth), 
      ease: "none", 
    }); 

    masterTl.to(textSectionRef.current, { 
      rotate: -15, 
      yPercent: -100, 
      xPercent: -30, 
      transformOrigin: "left top", 
      ease: "power1.inOut" 
    }, "+=0.1"); 

    masterTl.fromTo(tunnelSectionRef.current, 
      { 
        yPercent: 100, 
        rotate: 15, 
        transformOrigin: "right top", 
      },
      { 
        yPercent: 0, 
        rotate: 0, 
        ease: "power1.inOut" 
      },
      "<" 
    );

    const cards = gsap.utils.toArray<HTMLElement>(".tunnel-card"); 
    mm.add("(min-width: 1024px)", () => {
      cards.forEach((card, index) => { 
        masterTl.fromTo(card, 
          { scale: 0.2, opacity: 0, z: -600 },
          { scale: 1, opacity: 1, z: 0, duration: 1.2, ease: "power1.out" },
          `-=${index === 0 ? 0 : 0.8}` 
        );

        masterTl.to(card, { 
          yPercent: -130, 
          opacity: 0, 
          scale: 1.1, 
          duration: 0.9, 
          ease: "power1.in" 
        }); 
      });
    });

    mm.add("(max-width: 1023px)", () => {
      cards.forEach((card, index) => { 
        masterTl.fromTo(card, 
          { scale: 0.7, opacity: 0, yPercent: 30 },
          { scale: 1, opacity: 1, yPercent: 0, duration: 1.2, ease: "power2.out" },
          `-=${index === 0 ? 0 : 0.9}` 
        );

        masterTl.to(card, { 
          yPercent: -25, 
          scale: 0.85,
          opacity: 0, 
          duration: 0.9, 
          ease: "power2.in" 
        }); 
      });
    });

    return () => mm.revert();
  }, { scope: containerRef }); 

  return ( 
    <div id="discovery" ref={containerRef} className="w-full min-h-screen bg-blue-500 relative will-change-transform">
      <div 
        ref={textSectionRef} 
        className="absolute inset-0 w-full h-screen flex items-center bg-yellow-300 z-20 overflow-hidden"
      >
        <div ref={textTrackRef} className="flex whitespace-nowrap pl-6 sm:pl-20 min-h-40 sm:min-h-60 bg-neutral-900 pr-[40vw]">
          <h2 className="font-sans font-black text-[14vw] lg:text-[11vw] uppercase tracking-tighter leading-none text-white flex items-center gap-6 sm:gap-10">
            BU ALANDA <span className="text-lime-400">EĞLENCE</span> • 
            <span className="text-cyan-400">MUTLULUK</span> • 
            VE <span className="text-transparent bg-clip-text bg-linear-to-r from-fuchsia-500 to-pink-400">HEYECAN</span> VAR
          </h2>
        </div>
      </div>
      <div 
        ref={tunnelSectionRef} 
        className="absolute inset-0 w-full h-screen flex bg-[linear-gradient(0deg,rgba(255,174,0,1)0%,rgba(43,126,255,1)100%)] flex-col justify-between p-6 sm:p-16 z-10 overflow-hidden"
        style={{ perspective: "1200px" }} 
      >
        <div className="w-full flex justify-between items-start z-30 pointer-events-none mt-16 sm:mt-10">
          <div>
            <span className="text-[9px] sm:text-xs font-black tracking-[0.3em] uppercase text-neutral-200/80 block mb-1">
              ATMOSFER REHBERİ
            </span>
            <h2 className="font-sans font-black text-2xl sm:text-4xl text-white uppercase tracking-tight">
              ALANI KEŞFET
            </h2>
          </div>
        </div>

        <div className="absolute inset-0 w-full h-full flex items-center justify-center overflow-hidden">
          {EXPLORE_CARDS.map((card) => ( 
            <div
              key={card.id} 
              className={`tunnel-card absolute w-[85vw] max-w-82.5 lg:w-100 bg-lime-950 p-4 sm:p-6 rounded-2xl border border-white/10 shadow-2xl flex flex-col gap-3 sm:gap-4 ${card.align} max-lg:left-1/2 max-lg:top-1/2 max-lg:-translate-x-1/2 max-lg:translate-y-[-40%] transform-gpu`}
            >
              <div className="w-full h-44 sm:h-60 rounded-xl sm:rounded-3xl overflow-hidden relative group">
                <Image 
                  src={card.img} 
                  alt={card.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  width={400} 
                  height={500} 
                  priority
                />
                <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-transparent to-transparent opacity-80" />
                
                <span className="absolute top-3 left-4 sm:top-4 w-7 h-7 sm:w-8 sm:h-8 bg-black/60 backdrop-blur-xs rounded-full border border-white/20 flex items-center justify-center text-[10px] sm:text-xs font-mono text-lime-400 font-bold">
                  {card.id} 
                </span>
              </div>
              <div className="px-1 pb-1">
                <span className="text-[9px] sm:text-[10px] font-black tracking-widest text-lime-400 uppercase">
                  {card.id === "02" ? "JET HIZINDA" : "LOKASYON REHBERİ"} 
                </span>
                <h3 className="font-sans font-black text-base sm:text-xl text-white uppercase tracking-wide mt-0.5 mb-1 truncate">
                  {card.title} 
                </h3>
                <p className="font-sans text-[11px] sm:text-xs text-neutral-300 leading-relaxed line-clamp-3 sm:line-clamp-none">
                  {card.desc} 
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}