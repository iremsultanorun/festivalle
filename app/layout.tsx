import type { Metadata } from "next";
import { Geist, Geist_Mono, Fuzzy_Bubbles, Modak } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


// const rubikBubbles = Rubik_Bubbles({
//   variable: "--font-rubik-bubbles",
//   subsets: ["latin"],
//   weight: "400",
// });

const modak =Modak({
  variable: "--font-modak",
  weight:"400",
  subsets:["latin"]

});

const fuzzyBubbles = Fuzzy_Bubbles({
  variable: "--font-fuzzy-bubbles",
  subsets: ["latin"],
  weight: ["400", "700"], 
});

export const metadata: Metadata = {
  title: "Festivalle | Şehrin Ritmini Yakala",
  description: "GSAP ile güçlendirilmiş interaktif festival keşif platformu",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`
        ${geistSans.variable} 
        ${geistMono.variable} 
        ${modak.variable} 
        ${fuzzyBubbles.variable} 
        h-full antialiased
      `}
    >
      <body  cz-shortcut-listen="true">
        <SmoothScroll>
        {children}
        </SmoothScroll>
      </body>
    </html>
  );
}