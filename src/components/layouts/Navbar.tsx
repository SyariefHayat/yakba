"use client";

import { MENU_ITEMS } from "@/lib/constants";
import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

const Navbar = () => {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!navRef.current) return;

    gsap.set(navRef.current, { y: -100, opacity: 0 });

    gsap.to(navRef.current, {
      y: 0,
      opacity: 1,
      duration: 0.6,
      delay: 2,
      ease: "power2.out",
    });
  }, []);

  return (
    <nav
      ref={navRef}
      className="w-full flex items-center justify-between px-6 py-4 md:px-10 font-bold absolute z-10"
    >
      <Link href="/">
        <Image
          src="/logo.png"
          alt="Logo"
          width={100}
          height={100}
          className="w-16 h-16 md:w-20 md:h-20"
        />
      </Link>

      <ul className="hidden lg:flex gap-5 bg-white px-6 py-3 rounded-full text-[#1A3F26]">
        {MENU_ITEMS.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              className="relative text-base text-[#121212] hover:text-[#FF6900] transition-colors"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* CTA Button Desktop */}
      <Link href="/contact" className="hidden lg:block">
        <span className="inline-flex items-center gap-2 bg-[#1A3F26] text-white px-6 py-3 rounded-full">
          Hubungi Kami
        </span>
      </Link>
    </nav>
  );
};

export default Navbar;
