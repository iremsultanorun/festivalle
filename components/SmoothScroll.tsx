"use client";

import { useEffect, useRef } from "react";
import Lenis from "@studio-freight/lenis";
import gsap from "gsap";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // 1. Lenis Objesini Oluşturuyoruz
    const lenis = new Lenis({
      duration: .5,     // Kaydırma hızının yumuşaklık süresi (saniye)
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Yağ gibi kayma eğrisi
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    // 2. LAG ENGELLEME: GSAP Ticker ile Lenis'i Senkronize Etme
    // Bu sayede sayfa kayarken GSAP animasyonlarında milisaniyelik takılmalar (lag) yaşanmaz.
    const updateLenis = (time: number) => {
      // time * 1000 dönüştürmesi GSAP zamanlaması ile Lenis'i kusursuz eşitler
      lenis.raf(time * 1000); 
    };

    gsap.ticker.add(updateLenis);

    // GSAP'e lag korumasını (lagSmoothing) Lenis akışına göre ayarlamasını söylüyoruz
    gsap.ticker.lagSmoothing(0);

    // Clean-up (Sayfa değiştiğinde veya component kapandığında hafızayı temizle)
    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}