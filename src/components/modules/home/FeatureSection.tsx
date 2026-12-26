"use client";

import { FEATURES_ITEMS } from "@/lib/constants";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import Tree from "../elements/Tree";

gsap.registerPlugin(ScrollTrigger);

const FeatureSection = () => {
  const articleRefs = useRef<(HTMLElement | null)[]>([]);
  const ctaRef = useRef<HTMLDivElement>(null);
  const ctaHeadingRef = useRef<HTMLHeadingElement>(null);
  const ctaTextRef = useRef<HTMLParagraphElement>(null);
  const ctaButtonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate each feature article
      articleRefs.current.forEach((article, index) => {
        if (!article) return;

        const isReverse = FEATURES_ITEMS[index]?.isReverse;
        const textEl = article.querySelector("[data-animate='text']");
        const imageEl = article.querySelector("[data-animate='image']");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: article,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        });

        // Text slides from left (or right if reversed)
        if (textEl) {
          tl.fromTo(
            textEl,
            { x: isReverse ? 80 : -80, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
          );
        }

        // Image slides from right (or left if reversed)
        if (imageEl) {
          tl.fromTo(
            imageEl,
            { x: isReverse ? -80 : 80, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
            "-=0.4",
          );
        }
      });

      // CTA section animations
      if (ctaRef.current) {
        const ctaTl = gsap.timeline({
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        });

        if (ctaHeadingRef.current) {
          ctaTl.fromTo(
            ctaHeadingRef.current,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
          );
        }

        if (ctaTextRef.current) {
          ctaTl.fromTo(
            ctaTextRef.current,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
            "-=0.3",
          );
        }

        if (ctaButtonRef.current) {
          ctaTl.fromTo(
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
    <section className="w-full min-h-screen flex flex-col items-center justify-center gap-10 sm:gap-16 bg-[#FFD502] overflow-hidden relative">
      <div className="w-[90%] max-w-5xl bg-white p-6 sm:px-10 md:px-20 sm:py-14 md:py-20 rounded-3xl space-y-10 md:space-y-20">
        {FEATURES_ITEMS.map(
          (
            {
              id,
              title,
              description,
              image,
              imageAlt,
              isReverse,
              textButton,
              href,
            },
            index,
          ) => (
            <article
              key={id}
              ref={(el) => {
                articleRefs.current[index] = el;
              }}
              aria-labelledby={`feature-${id}`}
              className={`w-full flex flex-col-reverse gap-8 items-center
              md:flex-row md:items-center md:justify-between md:gap-10
              ${isReverse ? "md:flex-row-reverse" : "md:flex-row"}`}
            >
              {/* Teks */}
              <div
                data-animate="text"
                style={{ opacity: 0 }}
                className="w-full md:w-[40%] flex flex-col items-start gap-4"
              >
                <h3
                  id={`feature-${id}`}
                  className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl"
                >
                  {title}
                </h3>
                <p className="sm:text-lg">{description}</p>
                <Link href={href}>
                  <span className="inline-flex items-center gap-2 bg-[#1A3F26] text-white px-6 py-2 rounded-full">
                    {textButton}
                  </span>
                </Link>
              </div>

              {/* Gambar */}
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

      {/* ── CTA + Tree ── */}
      <div ref={ctaRef} className="w-full flex justify-center mb-15 px-4">
        {/* Teks CTA */}
        <div className="w-full sm:w-[90%] lg:w-[80%] text-center space-y-6 sm:space-y-7 z-10 hidden lg:block">
          <h2
            ref={ctaHeadingRef}
            style={{ opacity: 0 }}
            id="features-heading"
            className="font-heading font-bold text-3xl sm:text-5xl lg:text-6xl text-[#1A3F26]"
          >
            PROGRAM EDUKASI UNTUK SETIAP TAHAP TUMBUH KEMBANG ANAK
          </h2>
          <p
            ref={ctaTextRef}
            style={{ opacity: 0 }}
            className="w-[95%] lg:w-[70%] text-base sm:text-xl text-center mx-auto leading-relaxed"
          >
            Temukan potensi terbaik anak bersama YAKBA! Melalui pembelajaran
            yang ceria, kreatif, dan bernilai Islami, kami mendukung anak untuk
            terus bereksplorasi dan mengembangkan kemampuannya.
          </p>
          <div ref={ctaButtonRef} style={{ opacity: 0 }}>
            <Link href="https://wa.me/6285850811655">
              <span className="inline-flex items-center gap-2 bg-[#1A3F26] text-white px-6 py-3 rounded-full">
                Konsultasi Sekarang
              </span>
            </Link>
          </div>
        </div>

        {/* Tree kiri */}
        <Tree
          side="left"
          size="sm"
          className="absolute w-[25vw] lg:w-[20vw] left-0 bottom-0"
        />

        {/* Tree kanan */}
        <Tree
          side="right"
          size="sm"
          className="absolute w-[25vw] lg:w-[20vw] right-0 bottom-0"
        />
      </div>
    </section>
  );
};

export default FeatureSection;
