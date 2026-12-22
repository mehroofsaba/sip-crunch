import { useLayoutEffect, useRef } from "react";
import Button from "../components/Button";
import { gsap } from "../lib/gsap";
import { photoUrl, scrollToSection, useReducedMotion } from "../lib/utils";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (!root.current || reduced) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-img", { scale: 1.12, duration: 2.6, ease: "power2.out" }, 0)
        .from(".hero-shade", { opacity: 0, duration: 1.4 }, 0)
        .from(".hero-brand-sign", { y: -18, opacity: 0, duration: 1.1 }, 0.25)
        .from(".hero-line > span", { yPercent: 110, duration: 1.1, stagger: 0.14 }, 0.35)
        .from(".hero-cta", { y: 24, opacity: 0, duration: 0.8 }, 0.95);

      gsap.to(".hero-parallax", {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".hero-copy", {
        yPercent: -18,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "20% top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="top"
      ref={root}
      className="relative isolate h-[100svh] min-h-[620px] overflow-hidden bg-espresso"
    >
      <div className="hero-parallax absolute inset-x-0 -top-[8%] bottom-0">
        <img
          src={photoUrl("hero-exterior")}
          alt="The SIP&CRUNCH café: a cream building with a blush-pink striped awning, open glass doors, flowering plants and outdoor seating in warm afternoon sun"
          width={1214}
          height={1295}
          fetchPriority="high"
          decoding="async"
          draggable={false}
          className="hero-img h-full w-full object-cover object-[50%_20%]"
        />
      </div>
      <div className="hero-shade absolute inset-0 bg-gradient-to-r from-espresso/60 via-espresso/15 to-transparent" />
      <div className="hero-shade absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-espresso/35 to-transparent" />

      {/* The original illustrated mark replaces the placeholder lettering on the storefront sign. */}
      <div
        className="hero-brand-sign pointer-events-none absolute left-1/2 top-[1.5%] z-20 h-[clamp(104px,13vw,184px)] w-[clamp(300px,44vw,650px)] -translate-x-1/2 overflow-hidden rounded-[2px] bg-[#f8e8d2]/95 shadow-[0_5px_18px_rgba(53,29,18,0.16)] sm:top-[1.8%]"
        aria-label="SIP&CRUNCH Café illustrated storefront sign"
      >
        <img
          src="/photos/sip-crunch-logo.webp"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="h-full w-full object-cover"
          style={{ objectPosition: "center 78%" }}
        />
      </div>

      <div className="hero-copy relative mx-auto flex h-full max-w-[1400px] flex-col justify-end px-5 pb-32 sm:px-8 sm:pb-36 lg:justify-center lg:pb-16 lg:pt-40">
        <h1 className="font-serif text-[length:clamp(2.7rem,7.2vw,6.2rem)] font-medium leading-[0.96] tracking-[-0.02em] text-cream [text-shadow:0_2px_40px_rgba(40,20,10,0.45)]">
          <span className="hero-line block overflow-hidden pb-[0.08em]">
            <span className="block whitespace-nowrap">Good days</span>
          </span>
          <span className="hero-line block overflow-hidden pb-[0.08em]">
            <span className="block whitespace-nowrap">start with</span>
          </span>
          <span className="hero-line block overflow-hidden pb-[0.12em]">
            <span className="block whitespace-nowrap">good cravings.</span>
          </span>
        </h1>
        <div className="hero-cta mt-9">
          <Button variant="light" onClick={() => scrollToSection("menu")}>Explore Menu</Button>
        </div>
      </div>

      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -bottom-px h-[56px] w-full text-vanilla sm:h-[100px]"
        aria-hidden="true"
      >
        <path
          d="M0 78 C 150 18 330 112 540 66 S 930 4 1140 58 S 1370 96 1440 48 V120 H0 Z"
          fill="currentColor"
        />
      </svg>
    </section>
  );
}
