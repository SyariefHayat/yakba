"use client";

import { QURAN_PROGRAM_ITEMS } from "@/lib/constants";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const QuranProgramSection = () => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          },
        );
      }

      if (descRef.current) {
        gsap.fromTo(
          descRef.current,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: descRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          },
        );
      }

      const validCards = cardRefs.current.filter(Boolean);
      validCards.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            delay: i * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          },
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="mt-[clamp(2rem,5vw,4rem)] overflow-hidden px-5 sm:px-10 lg:px-16">
      <header className="flex flex-col gap-[clamp(1.25rem,3vw,2rem)] lg:flex-row lg:items-start lg:justify-between">
        <h2
          ref={headingRef}
          id="program-heading"
          style={{ opacity: 0 }}
          className="w-full font-heading text-3xl font-bold leading-tight sm:text-4xl lg:w-[45%] lg:text-5xl"
        >
          Jelajahi Program Seru Quran Fun Academy
        </h2>
        <div
          ref={descRef}
          style={{ opacity: 0 }}
          className="w-full pt-2 lg:w-[45%]"
        >
          <p className="text-base sm:text-lg leading-relaxed">
            Dari mengenal huruf hijaiyah hingga memahami kisah Islami, setiap
            kegiatan dirancang untuk menemani perjalanan anak dalam mengenal
            Al-Qur&apos;an.
          </p>
        </div>
      </header>

      <ul className="mt-[clamp(2rem,4vw,3rem)] grid w-full grid-cols-1 gap-[clamp(1.5rem,3vw,2.5rem)] sm:grid-cols-2 lg:grid-cols-3">
        {QURAN_PROGRAM_ITEMS.map(
          ({ id, title, image, imageAlt, description }, index) => (
            <li
              key={id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              style={{ opacity: 0 }}
            >
              <article
                aria-labelledby={`program-${id}`}
                className="flex flex-col gap-5 h-full"
              >
                <figure className="w-full h-52 sm:h-60 rounded-2xl overflow-hidden m-0">
                  <img
                    src={image}
                    alt={imageAlt}
                    className="w-full h-full object-cover"
                  />
                </figure>

                <div className="flex flex-col gap-3 flex-1">
                  <h4
                    id={`program-${id}`}
                    className="font-heading font-bold text-xl sm:text-2xl leading-tight"
                  >
                    {title}
                  </h4>
                  <p className="leading-relaxed flex-1 text-sm sm:text-base">
                    {description}
                  </p>
                  <Link href="/program">
                    <span className="inline-flex items-center gap-2 bg-[#1A3F26] text-white px-6 py-2 rounded-full">
                      Lihat lebih detail
                    </span>
                  </Link>
                </div>
              </article>
            </li>
          ),
        )}
      </ul>
    </section>
  );
};

export default QuranProgramSection;
