"use client"

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Discovery from "@/components/Discovery";
import Lineup from "@/components/Lineup";
import TimelineTunnel from "@/components/TimelineTunnel";
import Footer from "@/components/Footer";


export default function Home() {

  return (
   <div>
    <Navbar/>
    <Hero/>
    <Lineup/>
    <Discovery/>
    <TimelineTunnel/>
    <Footer/> 
   </div>
  );
}