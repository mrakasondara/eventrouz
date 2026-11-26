"use client";
import { useRef } from "react";
import { QuestionCard } from "./QuestionCard";
import { useGSAP } from "@gsap/react";
import { Animations } from "@/lib/animations";

export const Questions = () => {
  const refSection = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!refSection.current) return;
      Animations.questionsSection(refSection.current);
    },
    { scope: refSection }
  );

  return (
    <section
      ref={refSection}
      id="questions"
      className="flex flex-col gap-5 justify-center items-center py-40 px-5 font-grotesk bg-[url('/images/pattern.avif')]"
    >
      <h2 className="question-heading text-center md:text-start font-grotesk text-5xl font-bold">
        Butuh Bantuan?
      </h2>
      <p className="question-subtitle text-lg text-center">
        Cari jawaban cepat mengenai tiket, pembayaran, dan pengalaman eventmu.
      </p>
      <QuestionCard />
    </section>
  );
};
