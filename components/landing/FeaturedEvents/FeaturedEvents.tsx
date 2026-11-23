"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { toast } from "sonner";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FeaturedCard } from "./FeaturedCard";
import { EventsAPI } from "@/lib/services/api/events-api";
import { errorStyle } from "@/lib/toaster-styles";
import { EventCard as FeaturedEventsInterface } from "@/types/event";
import { SkeletonFeaturedEvents } from "@/components/skeleton/SkeletonFeaturedEvents";
import { Animations } from "@/lib/animations";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const FeaturedEvents = () => {
  const featuredRef = useRef<HTMLElement>(null);
  const [events, setEvents] = useState<FeaturedEventsInterface[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchFeaturedEvents = async () => {
      try {
        const response = await EventsAPI.getEvents({ limit: 5 });
        if (!isMounted) return;

        if (response.success) {
          setEvents(response.data);
        } else {
          toast.error(response.message, { style: errorStyle });
        }
      } catch (error) {
        if (!isMounted) return;
        toast.error("something error", { style: errorStyle });
        console.error(error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchFeaturedEvents();
    return () => {
      isMounted = false;
    };
  }, []);

  useGSAP(
    () => {
      if (loading || events.length === 0 || !featuredRef.current) return;

      Animations.featuredEventsSection(featuredRef.current);
      const frame = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      return () => cancelAnimationFrame(frame);
    },
    {
      scope: featuredRef,
      dependencies: [loading, events],
    }
  );

  return (
    <section
      ref={featuredRef}
      id="featured"
      className="flex flex-col font-grotesk border-b-2 bg-white"
    >
      <div className="flex bg-[#091413] justify-center px-5 pt-15 pb-30 relative">
        <h2 className="featured-title font-grotesk text-5xl text-center uppercase font-bold text-white">
          Beberapa
          <br />{" "}
          <span className="featured-highlight inline-block mt-1 bg-red-600 p-1">
            Event Pilihan
          </span>
        </h2>
      </div>
      <div className="w-full grid grid-cols-1 md:grid-cols-2 md:w-3/4 lg:w-1/2 gap-3 md:gap-5 -mt-15 pb-30 z-10 mx-auto px-5">
        {loading ? (
          <SkeletonFeaturedEvents />
        ) : (
          events?.map((event: FeaturedEventsInterface, index) => {
            return <FeaturedCard key={index} {...event} />;
          })
        )}
      </div>
      {!loading && (
        <Link
          href="/events"
          className="featured-link -mt-25 mb-5 px-5 underline md:w-3/4 lg:w-1/2 md:mx-auto cursor-pointer z-10 ml-auto"
        >
          Lihat event lainnya
        </Link>
      )}
    </section>
  );
};
