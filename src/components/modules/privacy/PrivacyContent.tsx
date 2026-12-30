import type { ReactNode } from "react";
import { getPayload } from "payload";
import config from "@payload-config";
import { CONTACT_EMAIL } from "@/lib/constants";
import { DEFAULT_PRIVACY_CONTENT } from "@/modules/privacy/globals/PrivacySettings";
import Tree from "../elements/Tree";

const renderInlineLinks = (text: string) => {
  const linkPattern =
    /\[([^\]]+)\]\(([^)]+)\)|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(linkPattern)) {
    const [markdown, markdownLabel, markdownHref] = match;
    const index = match.index ?? 0;
    const label = markdownLabel ?? markdown;
    const href =
      markdownHref ??
      (/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(markdown)
        ? `mailto:${markdown}`
        : null);
    const safeHref = href && /^(https?:\/\/|mailto:|\/)/i.test(href) ? href : null;

    nodes.push(text.slice(lastIndex, index));
    nodes.push(
      safeHref ? (
        <a className="underline" href={safeHref} key={`link-${index}`}>
          {label}
        </a>
      ) : (
        label
      ),
    );
    lastIndex = index + markdown.length;
  }

  nodes.push(text.slice(lastIndex));
  return nodes;
};

const renderPrivacyContent = (content: string) => {
  const blocks: ReactNode[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];
  let bullets: string[] = [];
  let currentSection = "";

  const flushParagraph = () => {
    if (!paragraph.length) return;
    blocks.push(
      <p key={`paragraph-${blocks.length}`}>
        {renderInlineLinks(paragraph.join(" "))}
      </p>,
    );
    paragraph = [];
  };

  const flushList = () => {
    if (!list.length) return;
    for (const item of list) {
      const titleAndDescription = item.match(/^(.+?)(?:\s*:\s*|\s+[–—]\s+)(.+)$/);
      blocks.push(
        <div className="space-y-1" key={`entry-${blocks.length}`}>
          <h3 className="font-heading text-xl font-bold text-[#171717] sm:text-2xl">
            {titleAndDescription
              ? renderInlineLinks(titleAndDescription[1])
              : renderInlineLinks(item)}
          </h3>
          {titleAndDescription && (
            <p>{renderInlineLinks(titleAndDescription[2])}</p>
          )}
        </div>,
      );
    }
    list = [];
  };

  const flushBullets = () => {
    if (!bullets.length) return;
    blocks.push(
      <ul className="list-disc space-y-2 pl-6" key={`bullets-${blocks.length}`}>
        {bullets.map((item, index) => (
          <li key={`bullet-${index}`}>{renderInlineLinks(item)}</li>
        ))}
      </ul>,
    );
    bullets = [];
  };

  for (const rawLine of content.split("\n")) {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      flushList();
      flushBullets();
      continue;
    }

    const heading =
      line.match(/^#{1,6}\s+(.+)$/)?.[1] ??
      (/^[A-Z0-9 &]+$/.test(line) ? line : null);
    if (heading) {
      flushParagraph();
      flushList();
      flushBullets();
      currentSection = heading.toLowerCase();
      blocks.push(
        <h2
          className="font-heading text-xl font-bold text-[#171717] sm:text-2xl"
          key={`heading-${blocks.length}`}
        >
          {renderInlineLinks(heading)}
        </h2>,
      );
      continue;
    }

    const bulletItem = line.match(/^(?:\*|-|•)\s+(.+)$/)?.[1];
    const collectedDataItem = line
      .replace(/^(?:\*|-|•)\s+/, "")
      .match(
        /^(nama|nomor WhatsApp dan\/atau alamat email|program yang Anda minati|halaman situs tempat formulir dikirim(?:;? dan)?|catatan persetujuan, termasuk versi teks persetujuan dan waktu persetujuan)[;.]?$/i,
      )?.[1];
    if (collectedDataItem) {
      flushParagraph();
      flushList();
      bullets.push(collectedDataItem);
      continue;
    }

    const purposeItem = line.match(
      /^(?:[*-]\s*)?(menanggapi pertanyaan dan menghubungi Anda mengenai program yang dipilih|memberikan informasi tentang jadwal, biaya, dan proses pendaftaran|menindaklanjuti proses pendaftaran|menjalankan administrasi serta perlindungan data yang berkaitan dengan layanan ini)[;.]?(?:\s+dan)?$/i,
    )?.[1];
    if (purposeItem) {
      flushParagraph();
      flushList();
      bullets.push(purposeItem);
      continue;
    }

    if (bulletItem) {
      flushParagraph();
      flushList();
      if (/tujuan|penggunaan|kumpulkan|dikumpulkan/.test(currentSection)) {
        bullets.push(bulletItem);
      } else if (line.startsWith("* ")) {
        bullets.push(bulletItem);
      } else {
        list.push(bulletItem);
      }
      continue;
    }

    const listItem = line.match(/^(?:\d+[.)])\s+(.+)$/)?.[1];
    if (listItem) {
      flushParagraph();
      flushBullets();
      list.push(listItem);
      continue;
    }

    flushList();
    flushBullets();
    paragraph.push(line);
  }

  flushParagraph();
  flushList();
  flushBullets();
  return blocks;
};

const PrivacyContent = async () => {
  const payload = await getPayload({ config });
  let content = DEFAULT_PRIVACY_CONTENT;
  let deletionContactEmail = CONTACT_EMAIL;

  try {
    const settings = await payload.findGlobal({
      slug: "privacy-settings",
      overrideAccess: false,
    });
    content = settings.policy_content || DEFAULT_PRIVACY_CONTENT;
    deletionContactEmail = settings.deletion_contact_email || CONTACT_EMAIL;
  } catch (error) {
    payload.logger.error({
      err: error,
      msg: "Unable to load privacy settings; showing the default privacy policy.",
    });
  }

  const hasSectionTitle = content.split("\n").some((line) => {
    const trimmed = line.trim();
    return (
      /^#{1,6}\s+\S/.test(trimmed) ||
      /^[A-Z0-9 &]+$/.test(trimmed)
    );
  });
  if (!hasSectionTitle) content = DEFAULT_PRIVACY_CONTENT;

  const contactLink = `[${deletionContactEmail}](mailto:${deletionContactEmail})`;
  content = content.replaceAll(`[${CONTACT_EMAIL}](mailto:${CONTACT_EMAIL})`, contactLink);

  return (
    <section className="relative flex w-full items-center justify-center overflow-hidden bg-[#FFD502] px-4 pb-32 sm:pb-40 lg:pb-48">
      <div className="z-10 w-[90%] max-w-5xl rounded-3xl bg-white px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14">
        <h1 className="text-center font-heading text-3xl font-bold leading-tight text-[#121212] sm:text-4xl lg:text-5xl">
          Kebijakan Privasi
        </h1>

        <div className="mx-auto mt-8 max-w-4xl space-y-3 text-sm leading-7 text-[#333] [&>h2+p]:mt-1! [&>h2+ul]:mt-1! sm:mt-10 sm:space-y-4 sm:text-base">
          {renderPrivacyContent(content)}
        </div>
      </div>

      <Tree
        side="left"
        size="sm"
        className="absolute bottom-0 left-0 z-20 w-[25vw] lg:w-[20vw]"
      />
      <Tree
        side="right"
        size="sm"
        className="absolute bottom-0 right-0 z-20 w-[25vw] lg:w-[20vw]"
      />
    </section>
  );
};

export default PrivacyContent;
