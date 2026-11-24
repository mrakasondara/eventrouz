"use client";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TabsContentComponent } from "./TabsContentComponent";
import { Animations } from "@/lib/animations";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const TicketsContent = ({ response }: { response: any }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<"mendatang" | "selesai">(
    "mendatang"
  );
  const tickets = Array.isArray(response?.data) ? response.data : [];

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container || tickets.length === 0 || prefersReducedMotion()) return;

      const frame = requestAnimationFrame(() => {
        Animations.cardSection(container);
        ScrollTrigger.refresh();
      });

      return () => cancelAnimationFrame(frame);
    },
    {
      scope: containerRef,
      dependencies: [tickets.length, activeTab],
    }
  );

  return (
    <div
      ref={containerRef}
      className="flex flex-col w-full lg:w-3/4 mx-auto py-10 font-grotesk"
    >
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold">Tiket Saya</h1>
        <p className="text-lg">
          Kelola semua tiket acara mendatang dan riwayat acara yang telah Anda
          hadiri.
        </p>
      </div>

      <div className="mt-5">
        <Tabs
          defaultValue="mendatang"
          onValueChange={(val) => setActiveTab(val as "mendatang" | "selesai")}
        >
          <TabsList variant="line" className="font-sans">
            <TabsTrigger value="mendatang" className="cursor-pointer">
              Akan datang
            </TabsTrigger>
            <TabsTrigger value="selesai" className="cursor-pointer">
              Selesai
            </TabsTrigger>
          </TabsList>

          <TabsContentComponent tickets={tickets} />
        </Tabs>
      </div>
    </div>
  );
};
