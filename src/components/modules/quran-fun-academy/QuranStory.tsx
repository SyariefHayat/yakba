"use client";

import {
  QURAN_FUN_ACADEMY_ITEMS,
  QURAN_FUN_ACADEMY_STORY,
} from "@/lib/constants";
import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import Tree from "../elements/Tree";

gsap.registerPlugin(ScrollTrigger);

const QuranStory = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const figureRef = useRef<HTMLElement>(null);
  const articleRef = useRef<HTMLElement>(null);
  const visionMissionRefs = useRef<(HTMLElement | null)[]>([]);
  const ctaRef = useRef<HTMLDivElement>(null);
  const ctaHeadingRef = useRef<HTMLHeadingElement>(null);
  const ctaTextRef = useRef<HTMLParagraphElement>(null);
  const ctaButtonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      [figureRef.current, articleRef.current].forEach((element) => {
        if (!element) return;
        gsap.fromTo(
          element,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          },
        );
      });

      visionMissionRefs.current.forEach((card, index) => {
        if (!card) return;
        const isReverse = QURAN_FUN_ACADEMY_ITEMS[index]?.isReverse;
        const text = card.querySelector("[data-animate='text']");
        const image = card.querySelector("[data-animate='image']");
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        });
        if (text) {
          timeline.fromTo(
            text,
            { x: isReverse ? 80 : -80, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
          );
        }
        if (image) {
          timeline.fromTo(
            image,
            { x: isReverse ? -80 : 80, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
            "-=0.4",
          );
        }
      });

      if (ctaRef.current) {
        const ctaTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        });

        if (ctaHeadingRef.current) {
          ctaTimeline.fromTo(
            ctaHeadingRef.current,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
          );
        }

        if (ctaTextRef.current) {
          ctaTimeline.fromTo(
            ctaTextRef.current,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
            "-=0.3",
          );
        }

        if (ctaButtonRef.current) {
          ctaTimeline.fromTo(
            ctaButtonRef.current,
            { scale: 0.8, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" },
            "-=0.2",
          );
        }
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="story-heading"
      className="w-full min-h-screen flex flex-col items-center justify-center gap-10 sm:gap-16 bg-[#FFD502] overflow-hidden relative"
    >
      <div className="w-[90%] max-w-5xl bg-white p-6 sm:px-10 md:px-20 sm:py-14 md:py-20 rounded-3xl space-y-10 md:space-y-20">
        <div className="space-y-8 md:space-y-10">
          <article
            ref={articleRef}
            className="flex flex-col items-center space-y-4 sm:text-lg text-center leading-relaxed"
          >
            <Image
              src="/quran-fun-academy-logo.png"
              alt="Logo Qur'an Fun Academy"
              width={100}
              height={100}
              loading="eager"
              className="w-16 h-16 md:w-30 md:h-30"
            />
            <p>{QURAN_FUN_ACADEMY_STORY}</p>
          </article>
        </div>

        {QURAN_FUN_ACADEMY_ITEMS.map(
          ({ id, title, desc, image, imageAlt, isReverse }, index) => (
            <article
              key={id}
              ref={(el) => {
                visionMissionRefs.current[index] = el;
              }}
              aria-labelledby={`about-${id}`}
              className={`w-full flex flex-col-reverse gap-8 items-center
              md:flex-row md:items-center md:justify-between md:gap-10
              ${isReverse ? "md:flex-row-reverse" : "md:flex-row"}`}
            >
              <div
                data-animate="text"
                style={{ opacity: 0 }}
                className="w-full md:w-[40%] flex flex-col items-start gap-4"
              >
                <h3
                  id={`about-${id}`}
                  className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl"
                >
                  {title}
                </h3>
                {Array.isArray(desc) ? (
                  <ul className="list-decimal space-y-2 pl-5 sm:text-lg">
                    {desc.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="sm:text-lg">{desc}</p>
                )}
              </div>

              <figure
                data-animate="image"
                style={{ opacity: 0 }}
                className="w-full md:w-[55%] h-56 sm:h-72 md:h-80 rounded-2xl m-0 shrink-0 overflow-hidden"
                role="img"
                aria-label={imageAlt}
              >
                <img
                  src={image}
                  alt={imageAlt}
                  className="w-full h-full object-cover"
                />
              </figure>
            </article>
          ),
        )}
      </div>

      {/* CTA + Tree */}
      <div
        ref={ctaRef}
        className="w-full flex justify-center mb-10 sm:mb-16 px-4"
      >
        <div className="w-full sm:w-[90%] lg:w-[80%] text-center space-y-3 sm:space-y-5 lg:space-y-7 z-10">
          <h2
            ref={ctaHeadingRef}
            style={{ opacity: 0 }}
            className="font-heading font-bold text-3xl sm:text-5xl lg:text-6xl text-[#1A3F26]"
          >
            Yuk, Tumbuh dan Belajar Bersama!
          </h2>
          <p
            ref={ctaTextRef}
            style={{ opacity: 0 }}
            className="w-[95%] lg:w-[70%] text-base sm:text-xl text-center mx-auto leading-relaxed"
          >
            Ikuti perjalanan seru belajar Al-Qur'an dan temukan inspirasi
            edukasi Islami untuk si kecil bersama Quran Fun Academy.
          </p>
          <div ref={ctaButtonRef} style={{ opacity: 0 }}>
            <Link
              href="https://www.instagram.com/quranfunacademy/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="inline-flex items-center gap-2 bg-[#1A3F26] text-white px-6 py-3 rounded-full">
                Ikuti Instagram Kami
              </span>
            </Link>
          </div>
        </div>

        <Tree
          side="left"
          size="sm"
          className="absolute w-[25vw] lg:w-[20vw] left-0 bottom-0"
        />
        <Tree
          side="right"
          size="sm"
          className="absolute w-[25vw] lg:w-[20vw] right-0 bottom-0"
        />
      </div>
    </section>
  );
};

export default QuranStory;
