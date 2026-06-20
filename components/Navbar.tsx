"use client";
import Link from "next/link";
import { useCallback, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { href: "#lineup", label: "Sahne alacaklar" },
  { href: "#discovery", label: "Alanı Keşfet" },
  { href: "#akis", label: "Zaman Tüneli" },
  { href: "#sss", label: "Sıkça Sorulanlar" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleAnchorClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      setMenuOpen(false);
      const target = document.querySelector(href);
      if (!target) return;
      ScrollTrigger.getAll().forEach((st) => {
        if (st.animation) st.animation.progress(1, false);
      });
      ScrollTrigger.refresh();
      target.scrollIntoView({ behavior: "instant" });
    },
    []
  );

  return (
    <>
      {/* NAV — z-20, ama menü açıkken logo ve buton gizlenir */}
      <nav className="w-full fixed top-0 left-0 z-20 bg-transparent px-6 min-[1150px]:px-24 py-6 md:py-8 flex justify-between items-center select-none pointer-events-none">
        
        {/* Logo — menü açıkken gizle */}
        <div
          className={`font-modak text-2xl sm:text-3xl text-pink-600 tracking-widest hover:scale-105 transition-all duration-300 pointer-events-auto ${
            menuOpen ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          FSTVL.
        </div>

        {/* Desktop linkler */}
        <div className="hidden lg:flex items-center gap-10 font-geist-mono font-bold text-sm capitalize tracking-[0.2em] text-white pointer-events-auto">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={(e) => handleAnchorClick(e, href)}
              className="hover:text-purple-100 transition-colors duration-200"
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {/* Kabileye Katıl — menü açıkken gizle */}
          <Link
            href="#bilet"
            onClick={(e) => handleAnchorClick(e, "#bilet")}
            className={`inline-flex group relative items-center justify-center px-3 sm:px-6 sm:py-3 py-2.5 transition-all duration-300 hover:scale-105 active:scale-95 pointer-events-auto ${
              menuOpen ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
          >
            <div className="absolute inset-0 rounded-3xl p-0.5 bg-linear-to-r from-lime-400 via-fuchsia-500 to-cyan-400 pointer-events-none">
              <div className="w-full h-full bg-black rounded-3xl" />
            </div>
            <span className="relative font-geist-mono text-xs sm:text-sm tracking-wide capitalize text-white">
              Kabileye Katıl
            </span>
          </Link>

          {/* Hamburger — her zaman z-50'de, overlay'in üstünde */}
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 relative pointer-events-auto"
            aria-label="Menüyü aç"
          >
            <span className={`block w-7 h-0.5 bg-orange-500 transition-all duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-7 h-0.5 bg-amber-400 transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
            <span className={`block w-7 h-0.5 bg-green-300 transition-all duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </nav>

      {/* Overlay — z-10, nav'ın altında */}
      <div
        className={`fixed inset-0 z-10 bg-black flex flex-col justify-center px-10 transition-all duration-500 lg:hidden ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-linear-to-br from-purple-950/40 via-black to-fuchsia-950/30 pointer-events-none" />

        <ul className="relative z-10 flex flex-col gap-2">
          {NAV_LINKS.map(({ href, label }, i) => (
            <li key={href} className="group">
              <Link
                href={href}
                onClick={(e) => handleAnchorClick(e, href)}
                className="relative flex items-center gap-4 py-4 font-geist-mono font-bold text-4xl md:text-5xl text-white/80 hover:text-white transition-all duration-300 hover:-translate-x-2"
                style={{ transitionDelay: menuOpen ? `${i * 60}ms` : "0ms" }}
              >
                <span className="absolute left-0 bottom-0 w-0 h-px bg-linear-to-r from-lime-400 via-fuchsia-500 to-cyan-400 group-hover:w-full transition-all duration-400" />
                <span className="text-sm text-white/30 font-geist-mono tabular-nums w-6">0{i + 1}</span>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}