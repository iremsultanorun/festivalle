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

// ❌ BURAYI SİL — modül seviyesinde registerPlugin SSR'ı kırıyor
// gsap.registerPlugin(ScrollTrigger);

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

  useGSAP(() => {
    // ✅ BURAYA AL — client tarafında, DOM hazırken çalışır
    gsap.registerPlugin(ScrollTrigger);

    const masterTl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=5000",
        pin: true,
        scrub: true,
      },
    });

    masterTl.fromTo(
      cylinderRef.current,
      { rotateY: 0 },
      { rotateY: -360, ease: "none" }
    );
  }, { scope: containerRef });

  const totalCards = TIMELINE_DATA.length;
  const anglePerCard = 360 / totalCards;
  const radius = 550;

  return (
    <div ref={containerRef} className="w-full h-screen bg-[linear-gradient(0deg,rgba(0,238,242,1)0%,rgba(255,174,0,1)100%)] relative overflow-hidden select-none">
      <div className="absolute inset-0 bg-radial-gradient from-neutral-900/50 via-neutral-950 to-black z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-lime-500/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="absolute top-12 left-12 z-30 pointer-events-none">
        <span className="text-xs font-black tracking-[0.4em] text-neutral-600 block mb-1">360° IMMERSIVE ARENA</span>
        <h2 className="font-sans font-black text-3xl text-white uppercase tracking-tight">KABİLE KRONOLOJİSİ</h2>
      </div>

      <div className="absolute inset-0 w-full h-full flex items-center justify-center z-10" style={{ perspective: "1800px" }}>
        <div
          ref={cylinderRef}
          className="relative w-72 h-96 transform-gpu"
          style={{ transformStyle: "preserve-3d", transform: "rotateX(10deg)" }}
        >
          {TIMELINE_DATA.map((item, index) => {
            const currentAngle = index * anglePerCard;
            return (
              <div
                key={index}
                className="absolute inset-0 w-full h-full bg-black backdrop-blur-md border border-white/10 rounded-[2.5rem] p-6 flex flex-col justify-between shadow-2xl shadow-neutral-900 transform-gpu"
                style={{
                  transform: `rotateY(${currentAngle}deg) translateZ(${radius}px) rotateY(90deg)`,
                  transformStyle: "preserve-3d",
                }}
              >
                <div className="w-full h-52 rounded-2xl overflow-hidden relative border border-white/5">
                  <Image src={item.img} alt={item.title} className="w-full h-full object-cover" width={300} height={300} />
                  <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-transparent to-transparent opacity-80" />
                  <span className="absolute top-4 right-4 text-[10px] font-mono bg-black/50 backdrop-blur-xs px-2 py-1 rounded-md text-lime-400 font-bold border border-white/10">
                    0{index + 1} / 0{totalCards}
                  </span>
                </div>

                <div className="absolute top-42.5 left-6 pointer-events-none">
                  <h3 className="font-sans font-black text-6xl text-white tracking-tighter filter drop-shadow-lg">
                    {item.year}
                  </h3>
                </div>

                <div className="mt-4 flex flex-col gap-1.5">
                  <span className="text-[9px] font-mono tracking-[0.3em] text-lime-400 font-bold uppercase">FESTIVAL HISTORY</span>
                  <h4 className="font-sans font-black text-lg text-white uppercase tracking-wide leading-snug">{item.title}</h4>
                  <p className="font-sans text-xs text-neutral-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}