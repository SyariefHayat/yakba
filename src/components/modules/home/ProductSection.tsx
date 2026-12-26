"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PRODUCT_ITEMS } from "@/lib/constants";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const ProductSection = () => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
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

      // Description animation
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

      // Cards — each card has its own ScrollTrigger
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
    <section className="px-5 sm:px-10 lg:px-16 pt-16 sm:pt-24 overflow-hidden">
      {/* Header */}
      <header className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between sm:gap-10">
        <h2
          ref={headingRef}
          id="product-heading"
          style={{ opacity: 0 }}
          className="w-full sm:w-1/2 lg:w-[45%] font-heading font-bold text-3xl sm:text-4xl md:text-5xl leading-tight"
        >
          Produk Edukasi Anak dari Yakba
        </h2>
        <div
          ref={descRef}
          style={{ opacity: 0 }}
          className="w-full sm:w-[45%] pt-2"
        >
          <p className="text-base sm:text-lg leading-relaxed">
            Produk pembelajaran islami yang membantu anak belajar doa, mengenal
            huruf hijaiyah, dan mengembangkan kreativitas sejak dini.
          </p>
        </div>
      </header>

      {/* Product Cards */}
      <ul className="w-full mt-10 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
        {PRODUCT_ITEMS.map(
          ({ id, title, image, imageAlt, description }, index) => (
            <li
              key={id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              style={{ opacity: 0 }}
            >
              <article
                aria-labelledby={`product-${id}`}
                className="flex flex-col gap-5 h-full"
              >
                <figure className="w-full h-60 sm:h-72 rounded-2xl overflow-hidden m-0 flex items-center justify-center">
                  <img
                    src={image}
                    alt={imageAlt}
                    className="w-full h-full object-cover"
                  />
                </figure>

                <div className="flex flex-col gap-3 flex-1">
                  <h4
                    id={`product-${id}`}
                    className="font-heading font-bold text-xl sm:text-2xl leading-tight"
                  >
                    {title}
                  </h4>
                  <p className="text-sm sm:text-base leading-relaxed flex-1">
                    {description}
                  </p>
                  <Link href="/product">
                    <span className="inline-flex items-center gap-2 bg-[#1A3F26] text-white px-6 py-2 rounded-full">
                      Lihat Produk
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

export default ProductSection;
