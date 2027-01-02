"use client";

import Grass from "@/components/modules/elements/Grass";
import LeftLine from "@/components/modules/elements/LeftLine";
import Star from "@/components/modules/elements/Star";
import { MENU_ITEMS } from "@/lib/constants";
import gsap from "gsap";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

const Navbar = () => {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : href.startsWith("/#")
        ? false
        : pathname.startsWith(href);

  const handleHashLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    closeMenu = false,
  ) => {
    if (pathname === "/" && href.startsWith("/#")) {
      event.preventDefault();
      const targetId = href.slice(2);
      const target = document.getElementById(targetId);
      if (closeMenu) {
        handleClose();
      }
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", href);
      }
      return;
    }

    if (closeMenu) {
      handleClose();
    }
  };

  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<(HTMLLIElement | null)[]>([]);
  const ctaRef = useRef<HTMLDivElement>(null);
  const isClosingRef = useRef(false);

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

  const handleClose = useCallback(() => {
    if (isClosingRef.current) return;

    if (!overlayRef.current) {
      setIsOpen(false);
      return;
    }

    isClosingRef.current = true;
    gsap.to(overlayRef.current, {
      y: "-100%",
      duration: 0.4,
      ease: "power3.inOut",
      onComplete: () => {
        isClosingRef.current = false;
        setIsOpen(false);
      },
    });
  }, []);

  const handleOpen = () => {
    isClosingRef.current = false;
    setIsOpen(true);
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (overlayRef.current) {
      gsap.fromTo(
        overlayRef.current,
        { y: "-100%" },
        { y: "0%", duration: 0.5, ease: "power3.out" },
      );
    }

    const items = menuItemsRef.current.filter(Boolean);
    if (items.length > 0) {
      gsap.fromTo(
        items,
        { y: -16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.06,
          delay: 0.2,
          ease: "power2.out",
        },
      );
    }

    if (ctaRef.current) {
      gsap.fromTo(
        ctaRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, delay: 0.45, ease: "power2.out" },
      );
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose]);

  return (
    <>
      <nav
        ref={navRef}
        className={`w-full flex items-center justify-between px-6 py-4 md:px-10 font-bold absolute z-10 transition-opacity duration-200 ${
          isOpen ? "opacity-0 pointer-events-none" : ""
        }`}
      >
        <Link href="/">
          <Image
            src="/logo.png"
            alt="Logo"
            width={100}
            height={100}
            loading="eager"
            className="w-16 h-16 md:w-20 md:h-20"
          />
        </Link>

        <ul className="hidden lg:flex gap-5 bg-white px-6 py-3 rounded-full text-[#1A3F26]">
          {MENU_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={(event) => handleHashLinkClick(event, item.href)}
                  aria-current={active ? "page" : undefined}
                  className={`relative text-base hover:text-[#FF6900] transition-colors ${
                    active ? "text-[#FF6900]" : "text-[#121212]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* CTA Button Desktop */}
        <Link href="/contact" className="hidden lg:block">
          <span className="inline-flex items-center gap-2 bg-[#1A3F26] text-white px-6 py-3 rounded-full">
            Hubungi Kami
          </span>
        </Link>

        {/* Hamburger Button Mobile */}
        <button
          type="button"
          onClick={handleOpen}
          aria-label="Buka menu navigasi"
          aria-expanded={isOpen}
          aria-controls="mobile-menu-overlay"
          className="lg:hidden inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#1A3F26] text-white hover:bg-[#159536] transition-colors cursor-pointer"
        >
          <Menu className="w-6 h-6" />
        </button>
      </nav>

      {/* Mobile Fullscreen Menu Overlay */}
      {isOpen && (
        <div
          id="mobile-menu-overlay"
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi mobile"
          className="fixed inset-0 z-50 flex flex-col lg:hidden bg-[#1A3F26] overflow-hidden"
        >
          {/* Decorative Elements across the entire page */}
          <LeftLine
            color="rgba(255, 255, 255, 0.1)"
            flipX
            scale={0.75}
            delay={0.2}
            duration={1}
            className="absolute top-20 -right-12 pointer-events-none"
          />
          <LeftLine
            color="rgba(255, 255, 255, 0.08)"
            scale={0.75}
            delay={0.35}
            duration={1}
            className="absolute bottom-8 -left-16 pointer-events-none"
          />
          <Star
            delay={0.35}
            className="top-44 right-8 w-7 h-7 pointer-events-none"
          />
          <Star
            delay={0.5}
            className="bottom-28 right-10 w-5 h-5 pointer-events-none"
          />
          <Star
            delay={0.65}
            className="top-1/2 right-4 w-4 h-4 pointer-events-none opacity-80"
          />
          <Grass
            delay={0.4}
            className="bottom-0 left-8 w-16 pointer-events-none invert opacity-25"
          />
          <Grass
            delay={0.55}
            skewAmount={-12}
            className="bottom-0 right-12 w-14 pointer-events-none invert opacity-25"
          />

          {/* Header */}
          <div className="w-full flex items-center justify-between px-6 py-4 md:px-10 shrink-0 relative z-10">
            <Link href="/" onClick={handleClose}>
              <Image
                src="/logo.png"
                alt="Logo"
                width={100}
                height={100}
                className="w-16 h-16 md:w-20 md:h-20"
              />
            </Link>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Tutup menu navigasi"
              className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Main Menu */}
          <div className="flex-1 relative z-10 flex flex-col justify-between px-6 py-8 md:px-10 overflow-y-auto">
            {/* Menu List: Menu -> garis horizontal -> Menu */}
            <ul className="relative z-10 flex flex-col w-full">
              {MENU_ITEMS.map((item, index) => {
                const active = isActive(item.href);
                return (
                  <li
                    key={item.label}
                    ref={(el) => {
                      menuItemsRef.current[index] = el;
                    }}
                    className="border-b border-white/25"
                  >
                    <Link
                      href={item.href}
                      onClick={(event) =>
                        handleHashLinkClick(event, item.href, true)
                      }
                      aria-current={active ? "page" : undefined}
                      className={`block py-4 md:py-5 text-2xl md:text-3xl font-heading font-bold hover:text-[#FFD502] transition-colors ${
                        active ? "text-[#FFD502]" : "text-white"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* CTA Mobile */}
            <div ref={ctaRef} className="relative z-10 pt-8 pb-4">
              <Link
                href="/contact"
                onClick={handleClose}
                className="inline-flex items-center justify-center w-full bg-[#159536] hover:bg-[#19a83e] text-white font-bold text-lg px-6 py-3.5 rounded-full transition-colors"
              >
                Hubungi Kami
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
