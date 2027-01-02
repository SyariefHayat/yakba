import { BOTTOM_LINKS, FOOTER_ITEMS } from "@/lib/constants";
import SmoothHashLink from "@/components/modules/elements/SmoothHashLink";
import Image from "next/image";
import Link from "next/link";

interface FooterLink {
  label: string;
  href: string;
  icon?: string;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
  isSocialMedia?: boolean;
}

const Footer = () => {
  return (
    <footer className="px-5 sm:px-10 lg:px-16 pt-10 lg:pt-0">
      {/* Columns */}
      <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-nowrap md:justify-between gap-8 md:gap-6">
        {FOOTER_ITEMS.map((column, index) => (
          <FooterColumn key={index} {...column} />
        ))}
      </div>

      {/* Bottom Bar */}
      <div className="w-full mt-10 py-6 border-t border-[#1A3F26]/10 mx-auto flex flex-col md:flex-row items-center justify-center md:justify-between gap-2 md:gap-0 font-poppins text-xs md:text-sm text-[#4A5568] text-center">
        <p>© 2026 Yakba Learning Center. All rights reserved.</p>
        <div className="flex gap-4">
          {BOTTOM_LINKS.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              className="hover:text-[#FF6900] transition-colors cursor-pointer"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
};

const FooterColumn = ({
  title,
  links,
  isSocialMedia = false,
}: FooterColumn) => {
  return (
    <div className="w-fit">
      <h3 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold">
        {title}
      </h3>

      {isSocialMedia ? (
        <div className="w-36 sm:w-40 mt-4 grid grid-cols-3 gap-4 md:gap-4">
          {links.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              target="_blank"
              className="hover:opacity-80 transition-opacity cursor-pointer"
            >
              <Image
                src={link.icon || ""}
                alt={link.label}
                width={
                  link.label === "YouTube"
                    ? 65
                    : link.label === "TikTok"
                      ? 53
                      : 60
                }
                height={
                  link.label === "YouTube"
                    ? 52
                    : link.label === "TikTok"
                      ? 61
                      : 60
                }
                className={`${
                  link.label === "YouTube"
                    ? "w-7 h-auto mt-0.5 md:w-8 md:mt-0.75 lg:w-10 lg:mt-1.5"
                    : link.label === "TikTok"
                      ? "w-auto h-7 md:h-8 lg:h-10"
                      : "w-7 h-7 md:w-8 md:h-8 lg:w-10 lg:h-10"
                }`}
              />
            </Link>
          ))}
        </div>
      ) : (
        <ul className="text-sm sm:text-base md:text-lg space-y-1.5 md:space-y-2.5 mt-4">
          {links.map((link, index) => (
            <li key={index}>
              <SmoothHashLink
                href={link.href}
                className="hover:text-[#FF6900] transition-colors cursor-pointer"
              >
                {link.label}
              </SmoothHashLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Footer;
