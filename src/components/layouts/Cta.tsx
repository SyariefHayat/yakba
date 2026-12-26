"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import LeftLine from "../modules/elements/LeftLine";
import Tree from "../modules/elements/Tree";
import YakbaText from "../modules/elements/YakbaText";

gsap.registerPlugin(ScrollTrigger);

const Cta = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const bottomAreaRef = useRef<HTMLDivElement>(null);
  const yakbaTextRef = useRef<HTMLDivElement>(null);

  // Decorative element refs
  const starLeftRef = useRef<HTMLDivElement>(null);
  const starRightRef = useRef<HTMLDivElement>(null);
  const starSmallRef = useRef<HTMLDivElement>(null);
  const capsuleLeftRef = useRef<HTMLDivElement>(null);
  const capsuleRightRef = useRef<HTMLDivElement>(null);
  const capsuleOrangeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header heading animation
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

      // Button animation
      if (buttonRef.current) {
        gsap.fromTo(
          buttonRef.current,
          { scale: 0.8, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: buttonRef.current,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          },
        );
      }

      // YAKBA text animation
      if (yakbaTextRef.current) {
        gsap.fromTo(
          yakbaTextRef.current,
          { scale: 0.5, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: "elastic.out(1, 0.5)",
            scrollTrigger: {
              trigger: yakbaTextRef.current,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          },
        );
      }

      // Star left (yellow) — scale + rotate in
      if (starLeftRef.current) {
        gsap.fromTo(
          starLeftRef.current,
          { scale: 0, rotation: -180, opacity: 0 },
          {
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.8,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: bottomAreaRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          },
        );
      }

      // Star right (green) — scale + rotate in
      if (starRightRef.current) {
        gsap.fromTo(
          starRightRef.current,
          { scale: 0, rotation: 180, opacity: 0 },
          {
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.8,
            delay: 0.15,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: bottomAreaRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          },
        );
      }

      // Small star (yellow) — pop in
      if (starSmallRef.current) {
        gsap.fromTo(
          starSmallRef.current,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            delay: 0.3,
            ease: "elastic.out(1, 0.4)",
            scrollTrigger: {
              trigger: bottomAreaRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          },
        );
      }

      // Left blue capsule — slide in from left
      if (capsuleLeftRef.current) {
        gsap.fromTo(
          capsuleLeftRef.current,
          { x: -40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            delay: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bottomAreaRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          },
        );
      }

      // Right green capsule — slide in from right
      if (capsuleRightRef.current) {
        gsap.fromTo(
          capsuleRightRef.current,
          { x: 40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            delay: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bottomAreaRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          },
        );
      }

      // Orange capsule — slide up + rotate in
      if (capsuleOrangeRef.current) {
        gsap.fromTo(
          capsuleOrangeRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: 0.35,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bottomAreaRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          },
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative mt-16 sm:mt-24 lg:mt-32 px-4 sm:px-10 lg:px-16 pb-10 sm:pb-16 lg:pb-20 overflow-hidden"
    >
      <header className="w-full sm:w-[90%] lg:w-[80%] mx-auto text-center space-y-5 sm:space-y-6">
        <h2
          ref={headingRef}
          id="cta-section"
          style={{ opacity: 0 }}
          className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl leading-tight"
        >
          Mulai Perjalanan <br /> Belajar Anak Anda Hari Ini
        </h2>
        <p
          ref={descRef}
          style={{ opacity: 0 }}
          className="w-[95%] sm:w-[70%] text-base sm:text-lg text-center mx-auto leading-relaxed"
        >
          Temani anak belajar doa, adab, dan nilai Islam dengan cara yang
          menyenangkan melalui video pembelajaran dari Yakba.
        </p>
        <div ref={buttonRef} style={{ opacity: 0 }}>
          <Link href="/program">
            <span className="inline-flex items-center gap-2 bg-[#1A3F26] text-white px-6 py-2 rounded-full">
              Mulai Sekarang
            </span>
          </Link>
        </div>
      </header>

      <div
        ref={bottomAreaRef}
        className="w-full mt-8 sm:mt-4 lg:mt-10 flex items-end justify-between h-40 sm:h-56 md:h-68 lg:h-80 rounded-2xl relative"
      >
        <Tree
          side="left"
          size="sm"
          scrollTrigger
          className="absolute w-[26vw] sm:w-[22vw] md:w-[20vw] lg:w-[10vw] bottom-0 -left-4 sm:-left-2 md:left-[2%] lg:bottom-auto lg:top-[-15%] lg:left-[13.5%] z-10"
        />

        <div
          ref={capsuleLeftRef}
          style={{ opacity: 0 }}
          className="absolute -left-2 sm:-left-8 lg:-left-16 -top-2 sm:-top-3 lg:-top-4 z-30"
        >
          <div className="w-3 h-12 sm:w-4 sm:h-16 md:w-5 md:h-20 lg:w-6 lg:h-25 bg-[#0776B5] rounded-full"></div>
        </div>

        <div
          ref={starLeftRef}
          style={{ opacity: 0 }}
          className="hidden md:block absolute md:left-8 md:-top-24 lg:left-20 lg:-top-48 z-30"
        >
          <svg
            viewBox="0 0 78 81"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-[35px] h-[36px] sm:w-[50px] sm:h-[52px] md:w-[65px] md:h-[67px] lg:w-[78px] lg:h-[81px]"
          >
            <path
              d="M26.1852 1.88697C26.2287 1.4939 26.3811 1.12088 26.6252 0.810008C26.8693 0.49914 27.1954 0.262801 27.5667 0.127658C27.938 -0.00748398 28.3397 -0.0360478 28.7265 0.0451894C29.1133 0.126427 29.4698 0.314232 29.7558 0.587411L44.8453 15.0321C45.839 15.9826 47.0481 16.6778 48.369 17.058C49.6898 17.4381 51.0828 17.4919 52.4285 17.2147L72.8799 12.9922C73.2672 12.9117 73.6694 12.9413 74.041 13.0776C74.4125 13.2139 74.7386 13.4515 74.9824 13.7635C75.2262 14.0756 75.3779 14.4496 75.4204 14.8433C75.4629 15.237 75.3944 15.6347 75.2228 15.9914L66.1633 34.79C65.5661 36.0304 65.2791 37.3977 65.3271 38.7742C65.3751 40.1506 65.7566 41.4951 66.4387 42.6917L76.7925 60.8243C76.9915 61.1688 77.0897 61.5623 77.076 61.9598C77.0623 62.3573 76.9372 62.7428 76.715 63.0725C76.4929 63.4021 76.1825 63.6626 75.8195 63.8241C75.4564 63.9856 75.0552 64.0417 74.6617 63.986L53.9803 61.1679C52.6178 60.983 51.2311 61.1321 49.9394 61.6022C48.6477 62.0724 47.4897 62.8495 46.5649 63.8669L32.5372 79.3181C32.2712 79.6126 31.928 79.8265 31.5465 79.9354C31.165 80.0443 30.7605 80.0438 30.3791 79.9341C29.9977 79.8243 29.6546 79.6096 29.389 79.3145C29.1233 79.0193 28.9457 78.6555 28.8763 78.2644L25.15 57.7239C24.9041 56.3678 24.3323 55.0917 23.484 54.0056C22.6356 52.9196 21.5361 52.0562 20.2804 51.49L1.25828 42.9165C0.895454 42.7547 0.585263 42.4942 0.363039 42.1647C0.140814 41.8351 0.0154918 41.4498 0.001346 41.0526C-0.0127999 40.6554 0.0847999 40.2623 0.283028 39.9181C0.481255 39.5738 0.772141 39.2923 1.12255 39.1055L19.5009 29.1993C20.712 28.5476 21.7464 27.6111 22.5153 26.4702C23.2842 25.3294 23.7644 24.0184 23.9146 22.6502L26.1852 1.88697Z"
              fill="#FFD502"
            />
          </svg>
        </div>

        <div
          ref={capsuleOrangeRef}
          style={{ opacity: 0 }}
          className="hidden lg:block absolute left-40 sm:left-55 md:left-70 lg:left-85 -bottom-1 rotate-35 z-30"
        >
          <div className="w-3 h-14 sm:w-4 sm:h-18 md:w-5 md:h-24 lg:w-6 lg:h-30 bg-[#E85206] rounded-full"></div>
        </div>

        <div
          ref={yakbaTextRef}
          style={{ opacity: 0 }}
          className="flex justify-center items-end mx-auto mb-2 sm:mb-4 md:mb-5 w-[170px] sm:w-[240px] md:w-[290px] lg:w-100 [&>div]:w-full [&>div]:left-0 [&>div>svg]:w-full [&>div>svg]:h-auto [&>div>svg]:left-0"
        >
          <YakbaText />
        </div>

        <Tree
          side="right"
          size="sm"
          scrollTrigger
          className="absolute w-[26vw] sm:w-[22vw] md:w-[20vw] lg:w-[10vw] bottom-0 -right-4 sm:-right-2 md:right-[2%] lg:bottom-auto lg:top-[-15%] lg:right-[13.5%] z-10"
        />

        <div
          ref={capsuleRightRef}
          style={{ opacity: 0 }}
          className="absolute -right-2 sm:-right-8 lg:-right-16 -top-2 sm:-top-3 lg:-top-4 z-30"
        >
          <div className="w-3 h-12 sm:w-4 sm:h-16 md:w-5 md:h-20 lg:w-6 lg:h-25 bg-[#099027] rounded-full"></div>
        </div>

        <div
          ref={starRightRef}
          style={{ opacity: 0 }}
          className="hidden md:block absolute md:right-8 md:-top-24 lg:right-20 lg:-top-48 z-30"
        >
          <svg
            viewBox="0 0 78 81"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-[35px] h-[36px] sm:w-[50px] sm:h-[52px] md:w-[65px] md:h-[67px] lg:w-[78px] lg:h-[81px]"
          >
            <path
              d="M47.316 0.587465C47.602 0.314287 47.9585 0.126482 48.3453 0.0452448C48.7321 -0.0359937 49.1338 -0.00742858 49.5051 0.127713C49.8764 0.262855 50.2025 0.499196 50.4466 0.810063C50.6907 1.12093 50.8431 1.49395 50.8866 1.88703L53.161 22.6517C53.3112 24.0186 53.7906 25.3283 54.558 26.4686C55.3255 27.6088 56.358 28.5454 57.5671 29.198L75.9479 39.1093C76.2964 39.2966 76.5855 39.5778 76.7825 39.921C76.9795 40.2643 77.0766 40.6559 77.0627 41.0516C77.0489 41.4474 76.9247 41.8314 76.7042 42.1603C76.4837 42.4892 76.1756 42.7499 75.8149 42.9128L56.7914 51.49C55.5366 52.0564 54.4379 52.9193 53.5898 54.0046C52.7418 55.0899 52.1698 56.365 51.9232 57.7202L48.1993 78.2659C48.1302 78.6576 47.9526 79.0221 47.6866 79.3178C47.4205 79.6135 47.0769 79.8285 46.6948 79.9382C46.3127 80.0479 45.9076 80.048 45.5256 79.9383C45.1437 79.8287 44.8003 79.6138 44.5346 79.3182L30.5032 63.8656C29.5784 62.8482 28.4203 62.071 27.1286 61.6009C25.8369 61.1308 24.4502 60.9817 23.0878 61.1666L2.41013 63.9861C2.01708 64.0408 1.61666 63.984 1.2544 63.8222C0.892154 63.6604 0.582617 63.4 0.361001 63.0708C0.139385 62.7415 0.0145895 62.3565 0.000804112 61.9597C-0.0129813 61.5628 0.0847993 61.1699 0.283023 60.8258L10.6317 42.6955C11.315 41.4987 11.6973 40.1536 11.7455 38.7763C11.7937 37.399 11.5065 36.0309 10.9085 34.79L1.8476 15.9952C1.67367 15.638 1.6035 15.2391 1.64509 14.8438C1.68668 14.4485 1.83835 14.0728 2.08283 13.7594C2.3273 13.446 2.65476 13.2076 3.02788 13.0713C3.40101 12.9351 3.80481 12.9064 4.19328 12.9885L24.6395 17.2134C25.9861 17.4926 27.3806 17.4401 28.7029 17.0603C30.0252 16.6806 31.2357 15.985 32.2303 15.0335L47.316 0.587465Z"
              fill="#109433"
            />
          </svg>
        </div>

        <div
          ref={starSmallRef}
          style={{ opacity: 0 }}
          className="hidden lg:block absolute right-10 -top-10 sm:right-14 sm:-top-14 md:right-18 md:-top-16 lg:right-24 lg:-top-20 z-30"
        >
          <svg
            viewBox="0 0 50 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-[22px] h-[21px] sm:w-[32px] sm:h-[31px] md:w-[40px] md:h-[38px] lg:w-[50px] lg:h-[48px]"
          >
            <path
              d="M23.8148 0.74218C23.9244 0.519347 24.0936 0.331776 24.3034 0.200634C24.5132 0.0694922 24.7553 0 25.0022 0C25.2492 0 25.4912 0.0694922 25.701 0.200634C25.9109 0.331776 26.0801 0.519347 26.1896 0.74218L31.9641 12.5181C32.3445 13.2932 32.9061 13.9638 33.6005 14.4723C34.295 14.9808 35.1016 15.312 35.9513 15.4376L48.8651 17.3403C49.1098 17.376 49.3397 17.4799 49.5288 17.6403C49.7178 17.8007 49.8586 18.0111 49.935 18.2478C50.0115 18.4846 50.0207 18.7381 49.9615 18.9798C49.9023 19.2215 49.7771 19.4417 49.6 19.6154L40.2609 28.7714C39.645 29.3757 39.1841 30.1216 38.9181 30.945C38.652 31.7684 38.5887 32.6445 38.7335 33.4979L40.9383 46.4341C40.9815 46.6804 40.9551 46.9339 40.8621 47.1657C40.769 47.3976 40.6132 47.5984 40.4122 47.7454C40.2113 47.8923 39.9733 47.9794 39.7256 47.9968C39.4778 48.0141 39.2302 47.961 39.011 47.8435L27.467 41.7328C26.7064 41.3307 25.8601 41.1206 25.001 41.1206C24.1419 41.1206 23.2956 41.3307 22.535 41.7328L10.9935 47.8435C10.7744 47.9603 10.527 48.0129 10.2797 47.9952C10.0324 47.9775 9.79491 47.8902 9.59437 47.7434C9.39383 47.5966 9.23825 47.396 9.14531 47.1646C9.05238 46.9331 9.02583 46.68 9.06868 46.4341L11.271 33.5005C11.4165 32.6466 11.3534 31.7699 11.0873 30.946C10.8213 30.1222 10.3601 29.3759 9.74362 28.7714L0.404463 19.618C0.225963 19.4444 0.0994733 19.2238 0.0394018 18.9814C-0.0206697 18.739 -0.0119074 18.4844 0.0646903 18.2468C0.141288 18.0091 0.282641 17.7979 0.472649 17.6372C0.662656 17.4765 0.893677 17.3727 1.1394 17.3378L14.0507 15.4376C14.9013 15.313 15.7091 14.9822 16.4045 14.4736C17.0999 13.9651 17.6622 13.294 18.0429 12.5181L23.8148 0.74218Z"
              fill="#FED504"
            />
          </svg>
        </div>
      </div>

      {/* Left & Right Line flush to screen edges (tablet) */}
      <div className="hidden md:block lg:hidden absolute left-0 bottom-14 z-20 pointer-events-none">
        <LeftLine
          color="#FFD502"
          flipX={true}
          scale={0.75}
          delay={0.5}
          scrollTrigger
        />
      </div>
      <div className="hidden md:block lg:hidden absolute right-0 bottom-14 z-20 pointer-events-none">
        <LeftLine
          color="#FFD502"
          flipX={false}
          scale={0.75}
          delay={0.5}
          scrollTrigger
        />
      </div>

      {/* Left & Right Line flush to screen edges (desktop) */}
      <div className="hidden lg:block absolute left-0 bottom-14 sm:bottom-20 z-20 pointer-events-none">
        <LeftLine
          color="#FFD502"
          flipX={true}
          scale={1.8}
          delay={0.5}
          scrollTrigger
        />
      </div>
      <div className="hidden lg:block absolute right-0 bottom-14 sm:bottom-20 z-20 pointer-events-none">
        <LeftLine
          color="#FFD502"
          flipX={false}
          scale={1.8}
          delay={0.5}
          scrollTrigger
        />
      </div>
    </section>
  );
};

export default Cta;
