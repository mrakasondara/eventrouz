"use client";
import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Animations } from "@/lib/animations";

gsap.registerPlugin(useGSAP);

export const Footer = () => {
  const pathname = usePathname();
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      Animations.footerAnimation(sectionRef.current);

      const timer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 100);

      return () => window.clearTimeout(timer);
    },
    { scope: sectionRef, dependencies: [pathname] }
  );

  if (pathname === "/signin" || pathname === "/signup") {
    return null;
  }

  const nav = [
    {
      id: 1,
      path: "hero-container",
      title: "Beranda",
    },
    {
      id: 2,
      path: "featured",
      title: "Event Pilihan",
    },
    {
      id: 3,
      path: "steps",
      title: "Tahapan",
    },
    {
      id: 4,
      path: "questions",
      title: "Pertanyaan",
    },
  ];

  return (
    <footer
      ref={sectionRef}
      className="w-full flex flex-col bg-black text-white py-8 px-5 md:px-20 mt-auto gap-8 font-jakarta"
    >
      <div className="flex flex-col md:flex-row md:justify-between gap-10">
        <h1 className="text-xl font-bold font-sans">Eventrouz</h1>
        <div className="flex justify-center md:justify-start">
          <ul className="flex md:text-sm gap-2">
            {nav.map((item) => {
              const cleanHash = item.path.replace(/^\/?#/, "");
              return (
                <li key={item.id}>
                  <Link
                    href={`/#${cleanHash}`}
                    className="hover:underline transition ease-in-out"
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="flex justify-center md:justify-between">
        <div className="hidden md:block"></div>
        <p className="font-light md:text-sm tracking-wider">
          Copyright 2026 <span className="ml-1">&copy;Eventrouz</span>
        </p>
      </div>
    </footer>
  );
};
