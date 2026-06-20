"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import festival_genesis from "@/public/timeline-tunnel-images/festival-genesis.jpeg";
import tribal_spirit from "@/public/timeline-tunnel-images/tribal-spirit.jpeg";
import obsidian_universe from "@/public/timeline-tunnel-images/obsidian-universe.jpeg";
import festival_gastronomy from "@/public/timeline-tunnel-images/festival-gastronomy.jpeg";
import grand_gathering from "@/public/timeline-tunnel-images/grand-gathering.jpeg";

const TIMELINE_DATA = [
  {
    year: "2022",
    title: "Fikir ve Doğuş",
    desc: "Bursa semalarında ilk kıvılcım çaktı. Özgür ruhların buluşacağı o mistik kabile vizyonu kağıda döküldü.",
    img: festival_genesis,
  },
  {
    year: "2023",
    title: "İlk Kıvılcım & Kabile Ruhu",
    desc: "Her şey birkaç dostun özgürlük ve mistik Küçük Prens hikayelerinin peşinden gitmesiyle fiziksel alana taşındı.",
    img: tribal_spirit,
  },
  {
    year: "2024",
    title: "3D Evren ve Obsidian Estetiği",
    desc: "Festivalin görsel kimliğini baştan yazdık. Kusursuz animasyonlar ilk kez fiziksel alanla pürüzsüzce buluştu.",
    img: obsidian_universe,
  },
  {
    year: "2025",
    title: "Gastronomi ve Jet Hızı",
    desc: "Müziğin ritmini sokak lezzetlerinin kusursuz enerjisiyle birleştirdik. Festival alanına gurme noktalar kurduk.",
    img: festival_gastronomy,
  },
  {
    year: "2026",
    title: "Büyük Kabile Buluşması",
    desc: "Ve şimdi buradayız. Bu devasa tünel, binlerce müzik ve sanatseveri kabile ruhuyla ağırlamaya tamamen hazır.",
    img: grand_gathering,
  },
];

export default function CylinderTimeline() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cylinderRef = useRef<HTMLDivElement | null>(null);
  const mobileTrackRef = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = containerRef.current!;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=4500",
          pin: true,
          scrub: 1,
        },
      });

      masterTl.fromTo(
        cylinderRef.current,
        { rotateY: 0 },
        { rotateY: -360, ease: "none" }
      );
    });

    mm.add("(max-width: 1023px)", () => {
      const track = mobileTrackRef.current!;
      
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=3500",
          pin: true,
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
      });

      masterTl.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth + 48),
        ease: "none",
      });
    });

    return () => mm.revert();
  }, { scope: containerRef });

  const totalCards = TIMELINE_DATA.length;
  const anglePerCard = 360 / totalCards;
  const radius = 480; 

  return (
    <div ref={containerRef} className="w-full h-screen bg-[linear-gradient(0deg,rgba(0,238,242,1)0%,rgba(255,174,0,1)100%)] relative overflow-hidden select-none" id="tunnel">
      <div className="absolute inset-0 bg-radial-gradient from-neutral-900/50 via-neutral-950 to-black z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 sm:w-150 sm:h-150 bg-lime-500/5 blur-[100px] sm:blur-[150px] rounded-full pointer-events-none" />

      <div className="absolute top-16 left-6 sm:top-18 sm:left-12 z-30 pointer-events-none">
        <span className="text-[10px] sm:text-xs font-black tracking-[0.4em] text-neutral-400 block mb-1">
          360° IMMERSIVE ARENA
        </span>
        <h2 className="font-sans font-black text-xl sm:text-3xl text-white uppercase tracking-tight">
          KABİLE KRONOLOJİSİ
        </h2>
      </div>

      <div className="hidden lg:flex absolute inset-0 w-full h-full items-center justify-center z-10" style={{ perspective: "1800px" }}>
        <div
          ref={cylinderRef}
          className="relative w-64 h-80 transform-gpu"
          style={{ transformStyle: "preserve-3d", transform: "rotateX(8deg)" }}
        >
          {TIMELINE_DATA.map((item, index) => {
            const currentAngle = index * anglePerCard;
            return (
              <div
                key={index}
                className="absolute inset-0 w-full h-full bg-black/95 backdrop-blur-md border border-white/10 rounded-4xl p-5 flex flex-col justify-between shadow-2xl shadow-neutral-900 transform-gpu"
                style={{
                  transform: `rotateY(${currentAngle}deg) translateZ(${radius}px) rotateY(90deg)`,
                  transformStyle: "preserve-3d",
                }}
              >
                <div className="w-full h-40 rounded-xl overflow-hidden relative border border-white/5 shrink-0">
                  <Image src={item.img} alt={item.title} className="w-full h-full object-cover" width={300} height={300} />
                  <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-transparent to-transparent opacity-80" />
                  <span className="absolute top-3 right-3 text-[9px] font-mono bg-black/50 backdrop-blur-xs px-2 py-0.5 rounded-md text-lime-400 font-bold border border-white/10">
                    0{index + 1} / 0{totalCards}
                  </span>
                </div>

                <div className="absolute top-[42%] left-5 pointer-events-none">
                  <h3 className="font-sans font-black text-5xl text-white tracking-tighter filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
                    {item.year}
                  </h3>
                </div>

                <div className="mt-2 flex flex-col gap-1">
                  <span className="text-[8px] font-mono tracking-[0.3em] text-lime-400 font-bold uppercase">FESTIVAL HISTORY</span>
                  <h4 className="font-sans font-black text-base text-white uppercase tracking-wide leading-tight">{item.title}</h4>
                  <p className="font-sans text-[11px] text-neutral-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex lg:hidden absolute inset-0 w-full h-full items-center z-10 overflow-hidden">
        <div 
          ref={mobileTrackRef} 
          className="flex items-center gap-6 pl-6 pr-[50vw] sm:pl-12 w-max"
        >
          {TIMELINE_DATA.map((item, index) => (
            <div
              key={index}
              className="w-[78vw] max-w-77.5 sm:max-w-85 h-[60vh] max-h-115 bg-black/90 backdrop-blur-md border border-white/10 rounded-4xl p-4 sm:p-5 flex flex-col justify-between shadow-2xl relative shrink-0"
            >
              <div className="w-full h-[45%] rounded-xl overflow-hidden relative border border-white/5 shrink-0">
                <Image src={item.img} alt={item.title} className="w-full h-full object-cover" width={300} height={300} priority />
                <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-transparent to-transparent opacity-80" />
                <span className="absolute top-3 right-3 text-[9px] font-mono bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded-md text-lime-400 font-bold border border-white/10">
                  0{index + 1} / 0{totalCards}
                </span>
              </div>

              <div className="absolute top-[38%] left-5 pointer-events-none">
                <h3 className="font-sans font-black text-5xl sm:text-6xl text-white tracking-tighter filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)]">
                  {item.year}
                </h3>
              </div>

              <div className="mt-2 flex flex-col gap-1 min-w-0">
                <span className="text-[8px] font-mono tracking-[0.3em] text-lime-400 font-bold uppercase">FESTIVAL HISTORY</span>
                <h4 className="font-sans font-black text-base sm:text-lg text-white uppercase tracking-wide leading-tight truncate">
                  {item.title}
                </h4>
                <p className="font-sans text-[11px] sm:text-xs text-neutral-400 leading-relaxed line-clamp-3 sm:line-clamp-none">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}