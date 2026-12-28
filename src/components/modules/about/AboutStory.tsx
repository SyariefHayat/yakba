"use client";

import gsap from "gsap";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { VISION_MISSION_ITEMS } from "@/lib/constants";
import Tree from "../elements/Tree";

gsap.registerPlugin(ScrollTrigger);

const AboutStory = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const figureRef = useRef<HTMLElement>(null);
  const articleRef = useRef<HTMLElement>(null);
  const visionMissionRefs = useRef<(HTMLElement | null)[]>([]);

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
        const isReverse = VISION_MISSION_ITEMS[index]?.isReverse;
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
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="story-heading"
      className="w-full flex items-center justify-center bg-[#FFD502] px-4 pb-16 sm:pb-24 overflow-hidden relative"
    >
      <div className="w-[90%] max-w-5xl bg-white p-6 sm:px-10 md:px-20 sm:py-14 md:py-20 rounded-3xl space-y-10 md:space-y-20">
        {/* ── Cerita Kami ── */}
        <div className="space-y-8 md:space-y-10">
          <figure
            ref={figureRef}
            className="w-full rounded-2xl overflow-hidden"
          >
            <img
              src="/about/hero.jpg"
              alt="Tim Yakba Learning Center bersama anak-anak dalam kegiatan belajar"
              className="w-full h-full object-cover aspect-video"
            />
          </figure>

          <article
            ref={articleRef}
            className="space-y-4 sm:text-lg leading-relaxed"
          >
            <p>
              YAKBA Learning Center merupakan lembaga pendidikan dan kreator
              konten edukasi Islami untuk anak usia TK hingga SD, dengan
              menghadirkan pengalaman belajar yang menyenangkan melalui
              nilai-nilai agama, pengetahuan, kreativitas, dan eksplorasi.
            </p>
          </article>
        </div>

        {VISION_MISSION_ITEMS.map(
          (
            { id, title, desc, image, imageAlt, isReverse, buttonText, href },
            index,
          ) => (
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
                {buttonText && href && (
                  <Link href={href}>
                    <span className="inline-flex items-center gap-2 bg-[#1A3F26] text-white px-6 py-2 rounded-full">
                      {buttonText}
                    </span>
                  </Link>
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

      {/* Trees stay anchored to the yellow section, outside the white card. */}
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
    </section>
  );
};

export default AboutStory;
