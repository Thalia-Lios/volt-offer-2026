"use client";

import { useEffect, useState } from "react";
import { Background } from "@/components/Background";
import { Gate } from "@/components/Gate";
import { Nav } from "@/components/Nav";
import { Hero, Contents } from "@/components/sections/intro";
import { Opportunity, Solution } from "@/components/sections/analysis";
import { Comparison, Documents, AddOns } from "@/components/sections/deliverables";
import { Technology, Architecture, Journey, Sitemap } from "@/components/sections/system";
import {
  Timeline,
  Investment,
  Delivery,
  NextSteps,
  Footer,
} from "@/components/sections/implementation";

export default function Page() {
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("unlocked") === "1") setUnlocked(true);
    } catch {
      /* sessionStorage unavailable */
    }
  }, []);

  function unlock() {
    setUnlocked(true);
    try {
      sessionStorage.setItem("unlocked", "1");
    } catch {
      /* ignore */
    }
  }

  return (
    <>
      <Background />
      {!unlocked ? (
        <Gate onUnlock={unlock} />
      ) : (
        <>
          <Nav />
          <main>
            <Hero />
            <Contents />
            <Opportunity />
            <Solution />
            <Comparison />
            <Documents />
            <AddOns />
            <Technology />
            <Architecture />
            <Journey />
            <Sitemap />
            <Timeline />
            <Investment />
            <Delivery />
            <NextSteps />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
