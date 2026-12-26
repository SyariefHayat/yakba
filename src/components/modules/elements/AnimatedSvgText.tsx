"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

export interface SvgLetter {
  width: number;
  height: number;
  viewBox: string;
  d: string;
  className?: string;
  fill?: string;
}

interface AnimatedSvgTextProps {
  letters: SvgLetter[];
  className?: string;
  stagger?: number;
  initialDelay?: number;
}

const AnimatedSvgText = ({
  letters,
  className = "",
  stagger = 0.12,
  initialDelay = 0.3,
}: AnimatedSvgTextProps) => {
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);

  useEffect(() => {
    const cleanups: (() => void)[] = [];

    pathRefs.current.forEach((letter, index) => {
      if (!letter) return;

      gsap.set(letter, {
        scaleY: 0,
        transformOrigin: "bottom center",
      });

      gsap.to(letter, {
        scaleY: 1,
        duration: 0.7,
        delay: initialDelay + index * stagger,
        ease: "elastic.out(1, 0.6)",
      });

      const onEnter = () => {
        gsap.to(letter, {
          scaleY: 1.15,
          duration: 0.2,
          ease: "power2.out",
          transformOrigin: "bottom center",
        });
      };

      const onLeave = () => {
        gsap.to(letter, {
          scaleY: 1,
          duration: 0.6,
          ease: "elastic.out(1, 0.5)",
          transformOrigin: "bottom center",
        });
      };

      letter.addEventListener("mouseenter", onEnter);
      letter.addEventListener("mouseleave", onLeave);

      cleanups.push(() => {
        letter.removeEventListener("mouseenter", onEnter);
        letter.removeEventListener("mouseleave", onLeave);
      });
    });

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [letters, stagger, initialDelay]);

  return (
    <div className={`flex relative z-20 bottom-0 ${className}`}>
      {letters.map((letter, index) => (
        <svg
          key={index}
          className={letter.className}
          fill="none"
          height={letter.height}
          viewBox={letter.viewBox}
          width={letter.width}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            ref={(el) => {
              pathRefs.current[index] = el;
            }}
            d={letter.d}
            fill={letter.fill ?? "#0B5D2E"}
          />
        </svg>
      ))}
    </div>
  );
};

export default AnimatedSvgText;
