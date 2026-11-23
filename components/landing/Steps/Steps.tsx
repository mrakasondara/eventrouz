"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { stepsItem } from "../../../lib/steps-items";
import { Animations } from "@/lib/animations";
import { StepCard } from "./StepCard";

gsap.registerPlugin(useGSAP);

export const Steps = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const cleanupMatchMedia = Animations.stepsSection(sectionRef.current);
      return () => cleanupMatchMedia?.();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="steps"
      ref={sectionRef}
      className="flex gap-30 flex-col justify-center items-center py-20 px-5 border-b-3 bg-purple-600"
    >
      <div className="flex flex-col gap-2 text-center font-lilita">
        <h2 className="step-title text-7xl uppercase text-white text-shadow-lg text-shadow-black">
          Pesan Tiket Dalam 4 Langkah
        </h2>
        <p className="step-subtitle md:w-1/2 mx-auto text-lg text-[#E0E0E0] font-grotesk capitalize">
          &quot;Mulai perjalananmu menuju pengalaman event yang luar biasa
          dengan proses pemesanan yang sederhana dan cepat.&quot;
        </p>
      </div>
      <div className="flex flex-col md:flex-row gap-0 justify-center items-center">
        {stepsItem.map((step, index) => {
          return <StepCard {...step} key={index} />;
        })}
      </div>
    </section>
  );
};
