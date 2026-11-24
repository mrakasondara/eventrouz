"use client";

import { useRef } from "react";
import { useSession } from "next-auth/react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { getEventDate } from "@/lib/date";
import { EventDetail } from "@/types/event";
import { SelectTicketForm } from "./SelectTicketForm";
import { Animations } from "@/lib/animations";

gsap.registerPlugin(useGSAP);

export const EventDetailContent = ({ data }: { data: EventDetail }) => {
  const { data: session } = useSession();
  const containerRef = useRef<HTMLElement>(null);

  const startAt = data?.start_at ?? "";
  const endAt = data?.end_at ?? "";
  const date = getEventDate({
    start_at: startAt,
    end_at: endAt,
    type: "short",
  });

  useGSAP(
    () => {
      if (!containerRef.current) return;
      Animations.eventDetail(containerRef.current);
    },
    { scope: containerRef }
  );

  return (
    <article
      ref={containerRef}
      className="detail-card flex flex-col w-full lg:w-3/4 mx-auto mt-30 font-grotesk border-2 shadow-[4px_4px_0px_0px_#091413] "
    >
      <section
        className={`w-full h-80 md:h-120 lg:h-140 flex items-center md:items-end md:pb-12 px-5 bg-cover bg-center`}
        style={{
          backgroundImage: data?.image_thumb_url
            ? `url('${data.image_thumb_url}')`
            : "none",
        }}
      >
        <div className="flex flex-col w-full text-center gap-3 md:text-start md:w-1/2">
          <h1 className="detail-overlay-title text-4xl md:text-5xl text-white font-semibold font-lilita text-shadow-lg">
            {data?.title}
          </h1>
          <p className="detail-overlay-meta md:text-lg font-semibold text-white">
            {data?.location} | {date}
          </p>
        </div>
      </section>

      <section className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 mt-3 p-5">
        <div className="detail-description flex flex-col gap-3">
          <h4 className="font-lilita text-lg">Deskripsi Event</h4>
          <p>{data?.description}</p>
        </div>

        {session && (
          <div className="flex flex-col gap-3">
            <h4 className="font-lilita text-lg">Pilih Tiket</h4>
            <SelectTicketForm data={data} />
          </div>
        )}
      </section>
    </article>
  );
};
