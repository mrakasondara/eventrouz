"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Order } from "@/types/order";
import { OrderCard } from "./OrderCard";
import { Animations } from "@/lib/animations";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const OrdersContent = ({ response }: { response: any }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container || response.data === 0 || prefersReducedMotion()) return;

      const frame = requestAnimationFrame(() => {
        Animations.cardSection(container);
        ScrollTrigger.refresh();
      });

      return () => cancelAnimationFrame(frame);
    },
    {
      scope: containerRef,
      dependencies: [response.data],
    }
  );

  return (
    <div
      ref={containerRef}
      className="flex flex-col w-full lg:w-3/4 mx-auto pb-10 h-full mt-20"
    >
      <section className="flex flex-col md:flex-row gap-5 font-grotesk md:items-center">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-semibold">Daftar Transaksi</h2>
        </div>
      </section>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 mt-5">
        {Boolean(response.data)
          ? response.data.map((order: Order) => {
              return <OrderCard {...order} key={order.id} />;
            })
          : "Daftar transaksi tidak tersedia"}
      </div>
    </div>
  );
};
