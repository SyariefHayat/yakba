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
      <div className="w-[90%] max-w-5xl rounded-3xl bg-white px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14 space-y-[clamp(2.5rem,5vw,4rem)]">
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
              lg:flex-row lg:items-center lg:justify-between lg:gap-10
              ${isReverse ? "lg:flex-row-reverse" : "lg:flex-row"}`}
            >
              <div
                data-animate="text"
                style={{ opacity: 0 }}
                className="w-full lg:w-[40%] flex flex-col items-start gap-4"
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
                className="w-full lg:w-[55%] h-56 sm:h-72 md:h-80 rounded-2xl m-0 shrink-0 overflow-hidden"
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
            Yuk, Jadi Bagian dari Perjalanan Kami!
          </h2>
          <p
            ref={ctaTextRef}
            style={{ opacity: 0 }}
            className="w-[95%] lg:w-[70%] text-base sm:text-xl text-center mx-auto leading-relaxed"
          >
            Terima kasih telah tumbuh bersama YAKBA. Kenali lebih dekat kisah
            kami dan bergabung dengan 130K+ pengikut lainnya di TikTok.
          </p>
          <div ref={ctaButtonRef} style={{ opacity: 0 }}>
            <Link
              href="https://www.tiktok.com/@yakbalearningcenter"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="inline-flex items-center gap-2 bg-[#1A3F26] text-white px-6 py-3 rounded-full">
                Ikuti TikTok Kami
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

export default AboutStory;
