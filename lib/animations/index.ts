import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const gsapTimeline = (scrollTrigger: any) => {
  return gsap.timeline({
    defaults: { ease: "power3.out" },
    scrollTrigger,
  });
};

export class Animations {
  static headerAnimation() {
    gsap.from(".header", {
      y: -24,
      duration: 0.5,
      opacity: 0,
      ease: "power3.out",
    });
  }

  static footerAnimation(
    container: HTMLElement,
  ) {
    gsap.fromTo(
    container,
    { y: 32, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.65,
      ease: "power2.out",
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: container,
        start: "top bottom",
        once: true,
      },
    }
  );
  }

  static heroLeftSection(container: HTMLElement) {
    ScrollTrigger.getAll().forEach((st) => {
      if (st.trigger === container) st.kill();
    });

    const scrollTrigger = {
      trigger: container,
      start: "top 85%",
      end: "bottom 15%",
      toggleActions: "play none restart reset",
    };

    const tl = gsapTimeline(scrollTrigger);

    tl.from(
      container.querySelectorAll(".hero-title-line"),
      {
        y: 32,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        clearProps: "transform,opacity",
      },
      "-=0.3"
    )
      .from(
        container.querySelector(".hero-highlight"),
        {
          scale: 0.85,
          rotation: -3,
          opacity: 0,
          duration: 0.5,
          ease: "back.out(1.7)",
          clearProps: "transform,opacity",
        },
        "-=0.35"
      )
      .from(
        container.querySelector(".hero-social-text"),
        {
          y: 16,
          opacity: 0,
          duration: 0.45,
          clearProps: "transform,opacity",
        },
        "-=0.25"
      )
      .from(
        container.querySelectorAll(".hero-avatar"),
        {
          scale: 0,
          opacity: 0,
          duration: 0.4,
          stagger: 0.06,
          ease: "back.out(1.7)",
          clearProps: "transform,opacity",
        },
        "-=0.25"
      )
      .from(
        container.querySelector(".hero-testimonial"),
        {
          x: -20,
          opacity: 0,
          duration: 0.5,
          clearProps: "transform,opacity",
        },
        "-=0.2"
      );
  }

  static heroRightSection(container: HTMLElement) {
    ScrollTrigger.getAll().forEach((st) => {
      if (st.trigger === container) st.kill();
    });

    const scrollTrigger = {
      trigger: container,
      start: "top 85%",
      end: "bottom 15%",
      toggleActions: "play none restart reset",
    };

    const tl = gsapTimeline(scrollTrigger);

    tl.from(
      container.querySelectorAll(".hero-step"),
      {
        x: 28,
        opacity: 0,
        duration: 0.55,
        stagger: 0.12,
        clearProps: "transform,opacity",
      },
      "-=0.55"
    )
      .from(
        container.querySelector(".hero-cta"),
        {
          y: 20,
          scale: 0.94,
          opacity: 0,
          duration: 0.5,
          ease: "back.out(1.5)",
          clearProps: "transform,opacity",
        },
        "-=0.55"
      )
      .from(container.querySelectorAll(".hero-end"), {
        x: -20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.12,
        ease: "back.out(1.5)",
        clearProps: "transform,opacity",
      });
  }

  static promoSection(container: HTMLElement) {
    ScrollTrigger.getAll().forEach((st) => {
      if (st.trigger === container) st.kill();
    });

    const scrollTrigger = {
      trigger: container,
      start: "top 80%",
      toggleActions: "play none none reset",
    };

    const promoTimeline = gsapTimeline(scrollTrigger);

    promoTimeline
      .from(
        container.querySelector(".promo-title"),
        {
          y: 36,
          scale: 0.92,
          opacity: 0,
          duration: 0.6,
          stagger: 0.14,
          ease: "back.out(1.7)",
          clearProps: "transform,opacity",
        },
        "-=0.95"
      )
      .from(
        container.querySelector(".promo-badge"),
        {
          y: 20,
          scale: 0.88,
          rotation: -2,
          opacity: 0,
          duration: 0.5,
          ease: "back.out(2)",
          clearProps: "transform,opacity",
        },
        "-=0.3"
      )
      .from(
        container.querySelector(".promo-cta"),
        {
          y: 22,
          scale: 0.9,
          opacity: 0,
          duration: 0.5,
          ease: "back.out(1.7)",
          clearProps: "transform,opacity",
        },
        "-=0.25"
      );
  }

  static featuredEventsSection(container: HTMLElement) {
    const scrollTrigger = {
      trigger: container,
      start: "top 80%",
      toggleActions: "play none none reset",
    };
    const tl = gsapTimeline(scrollTrigger);

    tl.from(container.querySelector(".featured-title"), {
      y: -24,
      opacity: 0,
      duration: 0.5,
      clearProps: "transform,opacity",
    })
      .from(
        container.querySelector("featured-highlight"),
        {
          scale: 0.85,
          rotation: -2,
          opacity: 0,
          duration: 0.5,
          ease: "back.out(1.7)",
          clearProps: "transform,opacity",
        },
        "-=0.3"
      )
      .from(
        container.querySelectorAll(".featured-card"),
        {
          y: 36,
          scale: 0.96,
          opacity: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: "back.out(1.4)",
          clearProps: "transform,opacity",
        },
        "-=0.25"
      )
      .from(
        container.querySelector(".featured-link"),
        {
          x: -16,
          opacity: 0,
          duration: 0.4,
          clearProps: "transform,opacity",
        },
        "-=0.2"
      );
  }

  static stepsSection(container: HTMLElement) {
    if (!container) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isMobile: "(max-width: 767px)",
        isDesktop: "(min-width: 768px)",
      },
      (context) => {
        const { isMobile } = context.conditions as {
          isMobile: boolean;
          isDesktop: boolean;
        };

        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: container,
            start: isMobile ? "top 85%" : "top 78%",
            toggleActions: "play none none reset",
          },
        });

        tl.from(container.querySelector(".step-title"), {
          y: 28,
          scale: 0.94,
          opacity: 0,
          duration: 0.55,
          clearProps: "transform,opacity",
        })
          .from(
            container.querySelector(".step-subtitle"),
            {
              y: 16,
              opacity: 0,
              duration: 0.45,
              clearProps: "transform,opacity",
            },
            "-=0.25"
          )
          .from(
            container.querySelectorAll(".step-card"),
            isMobile
              ? {
                  y: 32,
                  opacity: 0,
                  duration: 0.45,
                  stagger: 0.1,
                  ease: "back.out(1.4)",
                  clearProps: "transform,opacity",
                }
              : {
                  y: 40,
                  scale: 0.92,
                  opacity: 0,
                  duration: 0.55,
                  stagger: 0.12,
                  ease: "back.out(1.6)",
                  clearProps: "transform,opacity",
                },
            "-=0.2"
          );
      },
      container
    );
    return () => mm.revert();
  }

  static questionsSection(container: HTMLElement) {
    if (!container) return;

    const scrollTrigger = {
      trigger: container,
      start: "top 82%",
      toggleActions: "play none none reset",
    };
    const tl = gsapTimeline(scrollTrigger);

    tl.from(container.querySelector(".question-heading"), {
      y: 24,
      opacity: 0,
      duration: 0.5,
      clearProps: "transform,opacity",
    })
      .from(
        container.querySelector(".question-subtitle"),
        {
          y: 14,
          opacity: 0,
          duration: 0.4,
          clearProps: "transform,opacity",
        },
        "-=0.25"
      )
      .from(
        container.querySelectorAll(".question-item"),
        {
          y: 24,
          scale: 0.98,
          opacity: 0,
          duration: 0.45,
          stagger: 0.12,
          ease: "back.out(1.3)",
          clearProps: "transform,opacity",
        },
        "-=0.2"
      );

    return tl;
  }

  static cardSection(container: HTMLElement | HTMLDivElement) {
    const scrollTrigger = {
      trigger: container,
      start: "top 80%",
      toggleActions: "play none none reset",
    };
    const tl = gsapTimeline(scrollTrigger);

    tl.from(
      container.querySelectorAll(".card"),
      {
        y: 36,
        scale: 0.96,
        opacity: 0,
        duration: 0.75,
        stagger: 0.2,
        ease: "back.out(1.4)",
        clearProps: "transform,opacity",
      },
      "-=0.25"
    );
  }

  static eventDetail(container: HTMLElement) {
    const scrollTrigger = {
      trigger: container,
      start: "top 80%",
      toggleActions: "play none none reset",
    };
    const tl = gsapTimeline(scrollTrigger);

    tl.from(container.querySelectorAll(".detail-card"), {
      y: 24,
      opacity: 0,
      duration: 0.45,
      clearProps: "transform,opacity",
    })
      .from(
        container.querySelectorAll(".detail-overlay-title"),
        {
          y: 18,
          opacity: 0,
          duration: 0.45,
          clearProps: "transform,opacity",
        },
        "-=0.45"
      )
      .from(
        container.querySelectorAll(".detail-overlay-meta"),
        {
          y: 12,
          opacity: 0,
          duration: 0.4,
          clearProps: "transform,opacity",
        },
        "-=0.25"
      )
      .from(
        container.querySelectorAll(".detail-description"),
        {
          y: 18,
          opacity: 0,
          duration: 0.45,
          clearProps: "transform,opacity",
        },
        "-=0.2"
      );
  }

  static authPage(container: HTMLFormElement) {
    gsap.from(container, {
      y: 14,
      opacity: 0,
      duration: 0.65,
      ease: "power2.out",
      clearProps: "transform,opacity",
    });
  }
}
